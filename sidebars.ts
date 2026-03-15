import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Get Started',
      items: [
        'get-started/intro',
        'get-started/authentication',
        'get-started/developer-portal',
        'get-started/quickstart',
      ],
    },
    {
      type: 'category',
      label: 'Core Concepts',
      link: {
        type: 'doc',
        id: 'core-concepts/index',
      },
      items: [
        'core-concepts/agents',
        'core-concepts/chat',
        'core-concepts/connections',
        'core-concepts/mcp',
        'core-concepts/templates',
        'core-concepts/workflows',
        'core-concepts/scopes',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      items: [
        'reference/agents',
        'reference/workflows',
        'reference/mcp',
        'reference/auth',
        'reference/errors',
      ],
    },
  ],
};

export default sidebars;
