import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminAcquiredplan implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Acquiredplan',
                name: 'N8nDevAzureAzsadminAcquiredplan',
                icon: { light: 'file:./azure-azsadmin-acquiredplan.png', dark: 'file:./azure-azsadmin-acquiredplan.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Admin Subscriptions Management Client.',
                defaults: { name: 'Azure Azsadmin Acquiredplan' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminAcquiredplanApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
