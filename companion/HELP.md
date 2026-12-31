# Kramer VP-773A

Controls the Kramer VP-773A presentation switcher/scaler over the network.

## Configuration

- **Address**: the IP address or hostname of the VP-773A. The factory default is 192.168.1.39.

The module uses port 5000.

## Actions

- **Menu**, **Minus**, **Plus**, **Left**, **Right** and **Enter** press the menu buttons.
- **Switch input**
- **Display Mode**: single window, picture in picture, picture + picture, split or customized.
- **Window Control**: whether the menu controls the main or the PiP window.
- **No Signal**: the colour shown without a signal.
- **Blank Output**, **Freeze Output** and **Mute**
- **HDCP Mode** turns HDCP on or off for the selected HDMI or DP input.
- **Custom command** sends any command from the protocol section of the manual, for example `#Y 0,760,2` for the colour bar test pattern.
