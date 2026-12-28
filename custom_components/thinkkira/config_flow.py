"""Einrichtung: gefundene Geräte bestätigen, im Netz suchen, Adresse eintippen oder USB auswählen."""

from __future__ import annotations

import asyncio
from collections.abc import Mapping
import ipaddress
import re
from typing import Any

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.const import CONF_HOST, CONF_NAME, CONF_PORT
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.selector import (
    BooleanSelector,
    EntitySelector,
    EntitySelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
)
from homeassistant.helpers.service_info.usb import UsbServiceInfo
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo
import voluptuous as vol

from .bruecke import bruecke
from .const import (
    CONF_AKKUSCHUTZ,
    CONF_DETAILS,
    CONF_GERAETE,
    CONF_MITLESEN,
    CONF_MODELL,
    CONF_MODUS,
    CONF_OHNE,
    CONF_SERIENNR,
    CONF_STATION,
    CONF_STECKDOSE,
    CONF_WEG,
    DETAILS_VORGABE,
    DOMAIN,
    GAT,
    GRENZEN,
    HALTEN,
    KURZ,
    USB,
    WLAN,
)
from .geraet import ThinkKiraGeraet, bericht_holen
from .ladestation import ist_station
from .leitung import LeitungFehler, jarvis_alle, jarvis_bruecke
from .suche import usb_suchen, wlan_suchen


def adresse_ok(host: str) -> bool:
    """Private IPv4-Adresse oder ein Name im Heimnetz."""
    try:
        ip = ipaddress.ip_address(host)
    except ValueError:
        return bool(re.fullmatch(r"[A-Za-z0-9-]{1,63}(\.(local|lan|home|fritz\.box|internal))?", host)) and not host.isdigit()
    return ip.version == 4 and ip.is_private and not ip.is_loopback


def jarvis_zu_alt(hass: HomeAssistant) -> bool:
    """Eine Jarvis-Integration vor 1.5.0 kann den USB-Anschluss nicht teilen. Dann lassen wir ihn in Ruhe."""
    return bool(jarvis_alle(hass)) and not bruecke(hass).aktiv and jarvis_bruecke(hass) is None


def station_geraete(hass: HomeAssistant) -> dict[str, str]:
    """Geräte, deren Akkustand am Strom stimmt: M5 und SX. Das GAT zeigt am Strom keine brauchbare Akkuspannung."""
    return {
        e.unique_id: e.title
        for e in hass.config_entries.async_entries(DOMAIN)
        if e.unique_id and not ist_station(e) and e.data[CONF_MODELL] != GAT
    }


def station_felder(hass: HomeAssistant, o: Mapping[str, Any]) -> dict[Any, Any]:
    geraete = station_geraete(hass)
    eigene = [e.entity_id for e in er.async_get(hass).entities.values() if e.platform == DOMAIN]
    opts = [SelectOptionDict(value=c, label=n) for c, n in geraete.items()]
    return {
        vol.Required(CONF_STECKDOSE, default=o.get(CONF_STECKDOSE, vol.UNDEFINED)): EntitySelector(
            EntitySelectorConfig(domain="switch", exclude_entities=eigene)
        ),
        vol.Required(CONF_GERAETE, default=[c for c in o.get(CONF_GERAETE, geraete) if c in geraete]): SelectSelector(
            SelectSelectorConfig(options=opts, multiple=True, mode=SelectSelectorMode.LIST)
        ),
        vol.Required(CONF_MODUS, default=o.get(CONF_MODUS, HALTEN)): SelectSelector(
            SelectSelectorConfig(options=list(GRENZEN), translation_key="akkuschutz_modus", mode=SelectSelectorMode.LIST)
        ),
    }


def station_pruefen(hass: HomeAssistant, neu: dict[str, Any], eigener: str = "") -> dict[str, str]:
    """Eine Steckdose und ein Gerät gehören höchstens zu einer Ladestation."""
    if not neu[CONF_GERAETE]:
        return {CONF_GERAETE: "station_leer"}
    for e in hass.config_entries.async_entries(DOMAIN):
        if ist_station(e) and e.entry_id != eigener:
            if e.options[CONF_STECKDOSE] == neu[CONF_STECKDOSE]:
                return {CONF_STECKDOSE: "steckdose_vergeben"}
            if set(e.options[CONF_GERAETE]) & set(neu[CONF_GERAETE]):
                return {CONF_GERAETE: "geraet_vergeben"}
    return {}


class ThinkKiraConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    def __init__(self) -> None:
        self._daten: dict[str, Any] = {}
        self._titel = ""
        self._gefunden: dict[str, dict[str, Any]] = {}
        self._usb: list[dict[str, Any]] = []
        self._suche: asyncio.Task[dict[str, dict[str, Any]]] | None = None

    # ----- Von Hand
    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self.async_show_menu(step_id="user", menu_options=["suchen", "usb_anschluss", "adresse", "ladestation"])

    async def async_step_suchen(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if not self._suche:
            self._suche = self.hass.async_create_task(wlan_suchen(self.hass))
        if not self._suche.done():
            return self.async_show_progress(step_id="suchen", progress_action="suchen", progress_task=self._suche)
        bekannt = {e.data.get(CONF_HOST) for e in self._async_current_entries()}
        self._gefunden = {ip: r for ip, r in self._suche.result().items() if ip not in bekannt}
        self._suche = None
        return self.async_show_progress_done(next_step_id="auswahl" if self._gefunden else "nichts")

    async def async_step_nichts(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self.async_show_menu(step_id="nichts", menu_options=["suchen", "usb_anschluss", "adresse"])

    async def async_step_auswahl(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input and CONF_HOST in user_input:  # ist die Suche sofort fertig, kommt hier noch die Menüwahl an
            if not (errors := await self._wlan(user_input[CONF_HOST])):
                return self._anlegen()
        opts = [
            SelectOptionDict(value=ip, label=f"{r['name'] or r['kurz']} · {KURZ[r['modell']]} · {ip}")
            for ip, r in sorted(self._gefunden.items(), key=lambda x: x[1]["name"].lower())
        ]
        schema = vol.Schema({
            vol.Required(CONF_HOST, default=opts[0]["value"]): SelectSelector(SelectSelectorConfig(options=opts, mode=SelectSelectorMode.LIST))
        })
        return self.async_show_form(step_id="auswahl", data_schema=schema, errors=errors)

    async def async_step_adresse(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        host = ""
        if user_input is not None:
            host = user_input[CONF_HOST].strip().removeprefix("http://").rstrip("/")
            if not adresse_ok(host):
                errors[CONF_HOST] = "adresse_ungueltig"
            elif not (errors := await self._wlan(host)):
                return self._anlegen()
        return self.async_show_form(step_id="adresse", data_schema=vol.Schema({vol.Required(CONF_HOST, default=host): str}), errors=errors)

    async def async_step_usb_anschluss(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if jarvis_zu_alt(self.hass):
            return self.async_abort(reason="jarvis_alt")
        errors: dict[str, str] = {}
        if user_input is not None:
            p = next((p for p in self._usb if p["port"] == user_input[CONF_PORT]), None)
            errors = await self._usb_geraet(p["port"], p["seriennr"]) if p else {"base": "nicht_angesteckt"}
            if not errors:
                return self._anlegen()
        bekannt = {e.data.get(CONF_SERIENNR) for e in self._async_current_entries()} - {None, ""}
        self._usb = [p for p in await usb_suchen(self.hass) if not p["update"] and p["seriennr"] not in bekannt]
        if not self._usb:
            return self.async_abort(reason="usb_nichts")
        opts = [SelectOptionDict(value=p["port"], label=p["port"].rsplit("/", 1)[-1]) for p in self._usb]
        schema = vol.Schema({
            vol.Required(CONF_PORT, default=opts[0]["value"]): SelectSelector(SelectSelectorConfig(options=opts, mode=SelectSelectorMode.LIST))
        })
        return self.async_show_form(step_id="usb_anschluss", data_schema=schema, errors=errors)

    async def async_step_ladestation(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Eine schaltbare Steckdose und die Geräte, die daran laden."""
        if not station_geraete(self.hass):
            return self.async_abort(reason="station_kein_geraet")
        errors: dict[str, str] = {}
        if user_input is not None:
            if not (errors := station_pruefen(self.hass, user_input)):
                titel = user_input.pop(CONF_NAME).strip() or "Ladestation"
                return self.async_create_entry(title=titel, data={CONF_STATION: True}, options={**user_input, CONF_AKKUSCHUTZ: True, CONF_OHNE: []})
        name = "Ladestation" if self.hass.config.language.startswith("de") else "Charging station"
        felder = {vol.Required(CONF_NAME, default=name): TextSelector(), **station_felder(self.hass, user_input or {})}
        return self.async_show_form(step_id="ladestation", data_schema=vol.Schema(felder), errors=errors)

    # ----- Von Home Assistant gefunden
    async def async_step_zeroconf(self, discovery_info: ZeroconfServiceInfo) -> ConfigFlowResult:
        return await self._wlan_gefunden(discovery_info.host)

    async def async_step_integration_discovery(self, discovery_info: dict[str, Any]) -> ConfigFlowResult:
        return await self._wlan_gefunden(discovery_info[CONF_HOST])

    async def _wlan_gefunden(self, host: str) -> ConfigFlowResult:
        if not adresse_ok(host):
            return self.async_abort(reason="nicht_unterstuetzt")
        if any(e.data.get(CONF_HOST) == host and e.state.name == "LOADED" for e in self._async_current_entries()):
            return self.async_abort(reason="already_configured")  # nicht nochmal verbinden, das stört andere Programme
        # Gleichzeitig von mehreren Wegen gemeldet: nur einmal fragen
        if any(f["context"].get("title_placeholders", {}).get("adresse") == host for f in self._async_in_progress()):
            return self.async_abort(reason="already_in_progress")
        if fehler := await self._wlan(host):
            return self.async_abort(reason=next(iter(fehler.values())))
        return self._anbieten(host)

    async def async_step_usb(self, discovery_info: UsbServiceInfo) -> ConfigFlowResult:
        if discovery_info.serial_number and any(e.data.get(CONF_SERIENNR) == discovery_info.serial_number for e in self._async_current_entries()):
            return self.async_abort(reason="already_configured")
        if jarvis_zu_alt(self.hass):
            return self.async_abort(reason="jarvis_alt")
        if fehler := await self._usb_geraet(discovery_info.device, discovery_info.serial_number or ""):
            return self.async_abort(reason=next(iter(fehler.values())))
        return self._anbieten("USB")

    def _anbieten(self, wo: str) -> ConfigFlowResult:
        art = f"ThinkKira {KURZ[self._daten[CONF_MODELL]]}"
        self.context["title_placeholders"] = {"name": f"{self._titel} · {art} · {wo}" if self._titel != art else f"{art} · {wo}", "adresse": wo}
        return self._bestaetigen()

    def _bestaetigen(self) -> ConfigFlowResult:
        self._set_confirm_only()
        return self.async_show_form(
            step_id="bestaetigen",
            description_placeholders={
                "name": self._titel,
                "modell": f"ThinkKira {KURZ[self._daten[CONF_MODELL]]}",
                "weg": self._daten.get(CONF_HOST) or "USB",
            },
        )

    async def async_step_bestaetigen(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self._anlegen() if user_input is not None else self._bestaetigen()

    # ----- Gerät fragen
    async def _wlan(self, host: str) -> dict[str, str]:
        try:
            r = await bericht_holen(self.hass, host)
            if not r:
                return {"base": "nicht_unterstuetzt"}
            d = await ThinkKiraGeraet(self.hass, r["modell"], WLAN, host=host).kennung()
        except LeitungFehler as err:
            return {"base": err.schluessel}
        if not d.get("chip"):
            return {"base": "keine_antwort"}
        await self.async_set_unique_id(d["chip"], raise_on_progress=self.source != "user")
        self._abort_if_unique_id_configured(updates={CONF_HOST: host})
        self._titel = r["name"] or f"ThinkKira {KURZ[r['modell']]}"
        self._daten = {CONF_WEG: WLAN, CONF_MODELL: r["modell"], CONF_NAME: self._titel, CONF_HOST: host}
        return {}

    async def _usb_geraet(self, port: str, seriennr: str) -> dict[str, str]:
        b = bruecke(self.hass)
        g = b.loses_geraet(port)
        try:
            d = await g.kennung()
        except LeitungFehler as err:
            return {"base": err.schluessel}
        finally:
            if not b.aktiv:  # sonst hält die Brücke den Anschluss, bis das Gerät hinzugefügt ist
                await b.loses_schliessen(port)
        if not d.get("chip") or not d.get("version"):
            return {"base": "nicht_unterstuetzt"}  # ein anderes Gerät mit demselben USB-Chip
        await self.async_set_unique_id(d["chip"], raise_on_progress=self.source != "user")
        self._abort_if_unique_id_configured(updates={CONF_PORT: port, CONF_SERIENNR: seriennr})
        self._titel = d.get("name") or "ThinkKira GAT"
        self._daten = {CONF_WEG: USB, CONF_MODELL: GAT, CONF_NAME: self._titel, CONF_PORT: port, CONF_SERIENNR: seriennr}
        return {}

    def _anlegen(self) -> ConfigFlowResult:
        return self.async_create_entry(title=self._titel, data=self._daten)

    # ----- Adresse ändern
    async def async_step_reconfigure(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        entry = self._get_reconfigure_entry()
        if ist_station(entry):
            return self.async_abort(reason="station_zahnrad")
        if entry.data[CONF_WEG] == USB:
            return self.async_abort(reason="usb_nichts_zu_tun")
        errors: dict[str, str] = {}
        host = entry.data[CONF_HOST]
        if user_input is not None:
            host = user_input[CONF_HOST].strip().removeprefix("http://").rstrip("/")
            if not adresse_ok(host):
                errors[CONF_HOST] = "adresse_ungueltig"
            else:
                try:
                    d = await ThinkKiraGeraet(self.hass, entry.data[CONF_MODELL], WLAN, host=host).kennung()
                    if d.get("chip") == entry.unique_id:
                        return self.async_update_reload_and_abort(entry, data_updates={CONF_HOST: host})
                    errors["base"] = "anderes_geraet"
                except LeitungFehler as err:
                    errors["base"] = err.schluessel
        return self.async_show_form(step_id="reconfigure", data_schema=vol.Schema({vol.Required(CONF_HOST, default=host): str}), errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return ThinkKiraOptionen()


class ThinkKiraOptionen(OptionsFlow):
    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if ist_station(self.config_entry):
            return await self.async_step_station()
        if self.config_entry.data[CONF_WEG] == USB and bruecke(self.hass).aktiv:
            return self.async_show_menu(step_id="init", menu_options=["koppeln", "werte"])
        return await self.async_step_werte()

    async def async_step_station(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        o = self.config_entry.options
        errors: dict[str, str] = {}
        if user_input is not None:
            if not (errors := station_pruefen(self.hass, user_input, self.config_entry.entry_id)):
                ohne = [c for c in o.get(CONF_OHNE, []) if c in user_input[CONF_GERAETE]]
                return self.async_create_entry(data={**o, **user_input, CONF_OHNE: ohne})
        return self.async_show_form(step_id="station", data_schema=vol.Schema(station_felder(self.hass, user_input or o)), errors=errors)

    async def async_step_koppeln(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Code für das ThinkKira-Programm oder die App zeigen, gekoppelte Programme entfernen."""
        b = bruecke(self.hass)
        if user_input is not None:
            if user_input.get("entfernen"):
                await b.loesen(user_input["entfernen"])
            return self.async_create_entry(data=dict(self.config_entry.options))
        kunden = [SelectOptionDict(value=k["id"], label=k["name"]) for k in b.kunden()]
        schema = {vol.Optional("entfernen", default=[]): SelectSelector(SelectSelectorConfig(options=kunden, multiple=True))} if kunden else {}
        return self.async_show_form(step_id="koppeln", data_schema=vol.Schema(schema), description_placeholders={"code": b.code() or b.neuer_code()})

    async def async_step_werte(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(data={**user_input, CONF_DETAILS: int(user_input[CONF_DETAILS])})
        o = self.config_entry.options
        felder: dict[Any, Any] = {
            vol.Required(CONF_DETAILS, default=o.get(CONF_DETAILS, DETAILS_VORGABE)): NumberSelector(
                NumberSelectorConfig(min=2, max=120, step=1, mode=NumberSelectorMode.BOX, unit_of_measurement="min")
            )
        }
        if self.config_entry.data[CONF_WEG] == USB:
            felder[vol.Required(CONF_MITLESEN, default=o.get(CONF_MITLESEN, True))] = BooleanSelector()
        return self.async_show_form(step_id="werte", data_schema=vol.Schema(felder))
