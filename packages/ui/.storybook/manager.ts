import { addons } from 'storybook/manager-api';

addons.setConfig({
    layout: {
        navSize: 300,
        bottomPanelHeight: 300,
        rightPanelWidth: 300,
        panelPosition: 'bottom',
        showToolbar: true,
        initialActive: 'sidebar',
    },
    ui: {
        enableShortcuts: false,
    },
    toolbar: {
        title: { hidden: false },
        zoom: { hidden: false },
        eject: { hidden: false },
        copy: { hidden: false },
        fullscreen: { hidden: false },
    },
});