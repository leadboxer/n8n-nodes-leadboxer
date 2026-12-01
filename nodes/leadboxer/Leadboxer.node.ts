import { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class Leadboxer implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'LeadBoxer',
		name: 'leadboxer',
		icon: 'file:leadboxer.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Identify companies behind IPs, enrich domains and emails, and find people by persona',
		defaults: {
			name: 'LeadBoxer',
		},
		inputs: ['main'],
		outputs: ['main'],
		usableAsTool: true,
		codex: {
			alias: [
				'lead generation',
				'ip lookup',
				'domain lookup',
				'email lookup',
				'persona lookup',
				'contact enrichment',
				'company data',
				'geolocation',
				'lead enrichment',
			],
			categories: ['Marketing & Sales'],
			subcategories: {
				'Marketing & Sales': ['Lead Generation'],
			},
			resources: {
				primaryDocumentation: [
					{
						url: 'https://developers.leadboxer.com/docs/n8n/',
					},
				],
			},
		},
		credentials: [
			{
				name: 'leadBoxerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.leadboxer.com/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Domain',
						value: 'domain',
						description: 'Enrich company data from domain names',
					},
					{
						name: 'IP Address',
						value: 'ip',
						description: 'Identify companies behind IP addresses',
					},
					{
						name: 'Person',
						value: 'person',
						description: 'Enrich work emails and find people at a company by persona',
					},
				],
				default: 'domain',
				description: 'Choose what to look up: a domain, an IP address or a person',
			},
			// Domain Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['domain'],
					},
				},
				options: [
					{
						name: 'Lookup',
						value: 'lookup',
						action: 'Enrich domain data',
						description: 'Get enriched company information for any domain',
						routing: {
							request: {
								method: 'GET',
								url: '/domain-lookup',
							},
						},
					},
				],
				default: 'lookup',
			},
			{
				displayName: 'Domain',
				name: 'domain',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['domain'],
						operation: ['lookup'],
					},
				},
				default: '',
				placeholder: '={{ $json.domain }}',
				description:
					'The domain to lookup (e.g., leadboxer.com). Can use expressions to get from previous nodes.',
				routing: {
					request: {
						qs: {
							domain: '={{ $value }}',
						},
					},
				},
			},
			// IP Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['ip'],
					},
				},
				options: [
					{
						name: 'Lookup',
						value: 'lookup',
						action: 'Identify company from IP',
						description: 'Get company identification and detailed context for an IP address',
						routing: {
							request: {
								method: 'GET',
								url: '/ip-lookup',
							},
						},
					},
				],
				default: 'lookup',
			},
			{
				displayName: 'IP Address',
				name: 'ip',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['ip'],
						operation: ['lookup'],
					},
				},
				default: '',
				placeholder: '={{ $json.ip }}',
				description:
					'The IP address to lookup (e.g., 103.138.232.38). Can use expressions to get from previous nodes.',
				routing: {
					request: {
						qs: {
							ip: '={{ $value }}',
						},
					},
				},
			},
			// Person Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['person'],
					},
				},
				options: [
					{
						name: 'Email Lookup',
						value: 'emailLookup',
						action: 'Enrich a work email',
						description:
							'Get the professional profile of the person behind a work email (50 credits when a profile is found)',
						routing: {
							request: {
								method: 'POST',
								url: '/email-lookup',
							},
						},
					},
					{
						name: 'Find People by Persona',
						value: 'personaLookup',
						action: 'Find people at a company by persona',
						description:
							'Find the people at a company who match job titles (10 credits when at least one person is found)',
						routing: {
							request: {
								method: 'POST',
								url: '/persona-lookup',
							},
						},
					},
					{
						name: 'Get Work Email',
						value: 'personaEmailLookup',
						action: 'Get the work email of a person',
						description:
							'Get the work email of a person from a LinkedIn URL, or from a name and company domain (25 credits when an email is found)',
						routing: {
							request: {
								method: 'POST',
								url: '/persona-email-lookup',
							},
						},
					},
				],
				default: 'emailLookup',
			},
			// Person: Email Lookup
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				required: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['emailLookup'],
					},
				},
				default: '',
				description: 'The work email to enrich',
				routing: {
					send: {
						type: 'body',
						property: 'email',
					},
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['emailLookup'],
					},
				},
				description: 'Optional hints that improve the match',
				options: [
					{
						displayName: 'Company Domain',
						name: 'companyDomain',
						type: 'string',
						default: '',
						routing: {
							send: {
								type: 'body',
								property: 'companyDomain',
							},
						},
					},
					{
						displayName: 'Company Name',
						name: 'companyName',
						type: 'string',
						default: '',
						routing: {
							send: {
								type: 'body',
								property: 'companyName',
							},
						},
					},
					{
						displayName: 'First Name',
						name: 'firstName',
						type: 'string',
						default: '',
						routing: {
							send: {
								type: 'body',
								property: 'firstName',
							},
						},
					},
					{
						displayName: 'Last Name',
						name: 'lastName',
						type: 'string',
						default: '',
						routing: {
							send: {
								type: 'body',
								property: 'lastName',
							},
						},
					},
				],
			},
			// Person: Find People by Persona
			{
				displayName: 'Company Domain',
				name: 'personaDomain',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaLookup'],
					},
				},
				default: '',
				placeholder: 'e.g. leadboxer.com',
				description: 'The domain of the company to search',
				routing: {
					send: {
						type: 'body',
						property: 'domain',
					},
				},
			},
			{
				displayName: 'Job Titles',
				name: 'jobTitles',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaLookup'],
					},
				},
				default: '',
				placeholder: 'e.g. Head of Marketing, CMO',
				description: 'The persona’s job titles, separated by commas (up to 50)',
				routing: {
					send: {
						type: 'body',
						property: 'jobTitles',
						value:
							'={{ $value.split(",").map(title => title.trim()).filter(title => title.length > 0) }}',
					},
				},
			},
			{
				displayName: 'Options',
				name: 'personaOptions',
				type: 'collection',
				placeholder: 'Add Option',
				default: {},
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaLookup'],
					},
				},
				options: [
					{
						displayName: 'Max People',
						name: 'maxPeople',
						type: 'number',
						typeOptions: {
							minValue: 1,
							maxValue: 25,
						},
						default: 10,
						description: 'The maximum number of people to return (1 to 25)',
						routing: {
							send: {
								type: 'body',
								property: 'limit',
							},
						},
					},
					{
						displayName: 'Years of Experience',
						name: 'yearsOfExperience',
						type: 'multiOptions',
						options: [
							{ name: '1 to 2 Years', value: '1_2' },
							{ name: '3 to 5 Years', value: '3_5' },
							{ name: '6 to 10 Years', value: '6_10' },
							{ name: 'Less than 1 Year', value: '0_1' },
							{ name: 'More than 10 Years', value: '10' },
						],
						default: [],
						description: 'Only return people with this much experience in their current role',
						routing: {
							send: {
								type: 'body',
								property: 'yearsOfExperience',
							},
						},
					},
				],
			},
			// Person: Get Work Email
			{
				displayName: 'Find By',
				name: 'findBy',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaEmailLookup'],
					},
				},
				options: [
					{
						name: 'LinkedIn URL',
						value: 'linkedinUrl',
					},
					{
						name: 'Name and Company Domain',
						value: 'name',
					},
				],
				default: 'linkedinUrl',
				description: 'How to identify the person',
			},
			{
				displayName: 'LinkedIn URL',
				name: 'linkedinUrl',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaEmailLookup'],
						findBy: ['linkedinUrl'],
					},
				},
				default: '',
				placeholder: 'e.g. https://www.linkedin.com/in/janedoe',
				description: 'The person’s LinkedIn profile URL, for example from Find People by Persona',
				routing: {
					send: {
						type: 'body',
						property: 'linkedinUrl',
					},
				},
			},
			{
				displayName: 'First Name',
				name: 'firstName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaEmailLookup'],
						findBy: ['name'],
					},
				},
				default: '',
				routing: {
					send: {
						type: 'body',
						property: 'firstName',
					},
				},
			},
			{
				displayName: 'Last Name',
				name: 'lastName',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaEmailLookup'],
						findBy: ['name'],
					},
				},
				default: '',
				routing: {
					send: {
						type: 'body',
						property: 'lastName',
					},
				},
			},
			{
				displayName: 'Company Domain',
				name: 'companyDomain',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['person'],
						operation: ['personaEmailLookup'],
						findBy: ['name'],
					},
				},
				default: '',
				placeholder: 'e.g. leadboxer.com',
				routing: {
					send: {
						type: 'body',
						property: 'domain',
					},
				},
			},
		],
	};
}
