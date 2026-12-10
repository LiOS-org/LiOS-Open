import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://lios-org.github.io',
  base: '/LiOS-Open',
  integrations: [
    starlight({
      title: 'LiOS-Open',
      favicon: '/favicon.jpg',
      social: {
        github: 'https://github.com/LiOS-org/LiOS-Open',
      },
      sidebar: [
        { label: 'Getting Started', slug: 'index' },
        {
          label: 'UI Module',
          items: [
            { label: 'Overview', slug: 'modules/ui' },
            { label: 'Initialization', slug: 'modules/ui/initialization' },
            { label: 'About Elements', slug: 'modules/ui/about-elements' },
            {
              label: 'Node Methods',
              collapsed: false,
              items: [
                { label: 'Overview', slug: 'modules/ui/node-methods' },
                { label: 'Id', slug: 'modules/ui/node-methods/id' },
                { label: 'Class', slug: 'modules/ui/node-methods/class' },
                { label: 'Text', slug: 'modules/ui/node-methods/text' },
                { label: 'Style', slug: 'modules/ui/node-methods/style' },
                { label: 'Property', slug: 'modules/ui/node-methods/property' },
                { label: 'Attribute', slug: 'modules/ui/node-methods/attribute' },
                { label: 'Label', slug: 'modules/ui/node-methods/label' },
                { label: 'Event Listeners', slug: 'modules/ui/node-methods/event-listeners' },
                { label: 'Child', slug: 'modules/ui/node-methods/child' },
                {
                  label: 'Element Methods',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'modules/ui/node-methods/elementmethods' },
                    { label: 'a', slug: 'modules/ui/node-methods/elementmethods/a' },
                    { label: 'img', slug: 'modules/ui/node-methods/elementmethods/img' },
                    { label: 'input', slug: 'modules/ui/node-methods/elementmethods/input' },
                    { label: 'svg', slug: 'modules/ui/node-methods/elementmethods/svg' },
                  ],
                },
                { label: 'Parent', slug: 'modules/ui/node-methods/parent' },
                { label: 'Remove', slug: 'modules/ui/node-methods/remove' },
                { label: 'Clear', slug: 'modules/ui/node-methods/clear' },
                { label: 'Portals', slug: 'modules/ui/node-methods/portals' },
                { label: 'SVG', slug: 'modules/ui/node-methods/svg' },
              ],
            },
            {
              label: 'Style Engine',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'modules/ui/style-engine' },
                { label: 'Install CSS', slug: 'modules/ui/style-engine/install-css' },
                { label: 'Connect', slug: 'modules/ui/style-engine/connect' },
                { label: 'Clone Style', slug: 'modules/ui/style-engine/clone-style' },
              ],
            },
            {
              label: 'UI Extensions',
              collapsed: true,
              items: [
                { label: 'Extensions', slug: 'modules/ui/ui-extensions/extensions' },
                { label: 'Capabilities', slug: 'modules/ui/ui-extensions/capabilities' },
                { label: 'Context', slug: 'modules/ui/ui-extensions/context' },
                { label: 'Creating an Extension', slug: 'modules/ui/ui-extensions/creating-an-extension' },
                { label: 'Advanced Capabilities', slug: 'modules/ui/ui-extensions/advance-extension-capabilities' },
                { label: 'Standard Extensions', slug: 'modules/ui/ui-extensions/standard-extensions' },
                {
                  label: 'Components',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'modules/ui/ui-extensions/components/components' },
                    { label: 'Buttons', slug: 'modules/ui/ui-extensions/components/buttons' },
                    { label: 'Normal Button', slug: 'modules/ui/ui-extensions/components/buttons/normal' },
                    { label: 'Button Group', slug: 'modules/ui/ui-extensions/components/buttons/button-group' },
                    { label: 'Action Button', slug: 'modules/ui/ui-extensions/components/buttons/action-button' },
                    { label: 'Tables', slug: 'modules/ui/ui-extensions/components/tables' },
                  ],
                },
                {
                  label: 'Effects',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'modules/ui/ui-extensions/effects' },
                    { label: 'Frosted Glass', slug: 'modules/ui/ui-extensions/effects/frosted-glass' },
                    { label: 'Text Shadow', slug: 'modules/ui/ui-extensions/effects/text-shadow' },
                  ],
                },
                {
                  label: 'Overlays',
                  collapsed: true,
                  items: [
                    { label: 'Overview', slug: 'modules/ui/ui-extensions/overlays' },
                    { label: 'Window', slug: 'modules/ui/ui-extensions/overlays/window' },
                    { label: 'Popup', slug: 'modules/ui/ui-extensions/overlays/popup' },
                    { label: 'Tooltip', slug: 'modules/ui/ui-extensions/overlays/tooltip' },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Components Module',
          items: [
            { label: 'Overview', slug: 'modules/components' },
            { label: 'Buttons', slug: 'modules/components/buttons' },
            { label: 'Normal Buttons', slug: 'modules/components/normal-buttons' },
            { label: 'Action Buttons', slug: 'modules/components/action-buttons' },
          ],
        },
        {
          label: 'Effects Module',
          items: [
            { label: 'Overview', slug: 'modules/effects' },
            {
              label: 'CSS',
              items: [
                { label: 'Frosted Glass', slug: 'modules/effects/css/frosted-glass' },
                { label: 'Text Shadow', slug: 'modules/effects/css/text-shadow' },
              ],
            },
            {
              label: 'JS',
              items: [
                { label: 'Frosted Glass', slug: 'modules/effects/js/frosted-glass' },
                { label: 'Text Shadow', slug: 'modules/effects/js/text-shadow' },
              ],
            },
          ],
        },
      ],
    }),
  ],
});
