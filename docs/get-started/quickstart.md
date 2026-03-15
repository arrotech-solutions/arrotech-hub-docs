---
id: quickstart
title: Quickstart
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Quickstart

Get your first Arrotech Hub API call running in less than 5 minutes.

## 1. Get your API Key

Login to the [Arrotech Hub Dashboard](https://hub.arrotechsolutions.com) and navigate to **Developer Settings** to generate your API Key.

## 2. Your First API Call

The simplest way to verify your connection is to check the available LLM providers.

<Tabs>
<TabItem value="curl" label="cURL">

```bash
curl -X GET "https://prod.api.arrotechsolutions.com/chat/providers" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

</TabItem>
<TabItem value="python" label="Python">

```python
import requests

url = "https://prod.api.arrotechsolutions.com/chat/providers"
headers = {"Authorization": "Bearer YOUR_API_KEY"}

response = requests.get(url, headers=headers)
print(response.json())
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
fetch('https://prod.api.arrotechsolutions.com/chat/providers', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
})
.then(response => response.json())
.then(data => console.log(data));
```

</TabItem>
</Tabs>

## 3. What's Next?

Now that you've made your first call, you can:

- [Connect a platform](../core-concepts/connections) like Slack or Zoho.
- [Interact with MCP tools](../core-concepts/mcp) to give your AI real-world capabilities.
- [Deploy an Autonomous Agent](../core-concepts/agents) to handle tasks in the background.

> [!important]
> Remember to keep your API key secret. If compromised, revoke it immediately in the dashboard.
