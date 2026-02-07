import { API_BASE_URL, TOKEN } from './config.js';
export const listFiles = async (args) => {
    const response = await fetch(`${API_BASE_URL}/vault/${args.directory}`, {
        headers: {
            Authorization: `Bearer ${TOKEN}`,
        },
    });
    if (!response.ok) {
        const status = response.status;
        const statusText = response.statusText;
        let errorDetails;
        try {
            errorDetails = await response.text();
        }
        catch (e) {
            errorDetails = 'Could not retrieve error details';
        }
        return {
            content: [
                {
                    type: 'text',
                    text: `Failed to list files: Status ${status} ${statusText}\nRequest Path: /vault/${args.directory}\nDetails: ${errorDetails}`,
                },
            ],
        };
    }
    const text = await response.text();
    return {
        content: [{ type: 'text', text }],
    };
};
