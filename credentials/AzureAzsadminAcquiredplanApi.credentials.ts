import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAzsadminAcquiredplanApi implements ICredentialType {
        name = 'N8nDevAzureAzsadminAcquiredplanApi';

        displayName = 'Azure Azsadmin Acquiredplan API';

        icon: Icon = { light: 'file:../nodes/AzureAzsadminAcquiredplan/azure-azsadmin-acquiredplan.png', dark: 'file:../nodes/AzureAzsadminAcquiredplan/azure-azsadmin-acquiredplan.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Azsadmin Acquiredplan API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
