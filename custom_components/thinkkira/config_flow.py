"""Einrichtung. Die Geräte kommen mit der nächsten Version."""

from homeassistant.config_entries import ConfigFlow

DOMAIN = "thinkkira"


class ThinkKiraConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        return self.async_abort(reason="kommt_bald")
