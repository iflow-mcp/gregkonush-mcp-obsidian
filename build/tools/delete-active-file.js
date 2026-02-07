import { API_BASE_URL, TOKEN } from './config.js';
export const deleteActiveFile = async () => {
    const response = await fetch(`${API_BASE_URL}/active`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${TOKEN}`,
        },
    });
    if (!response.ok) {
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({ error: `Failed to delete active file: ${response.statusText}` }),
                },
            ],
        };
    }
    return {
        content: [{ type: 'text', text: 'Active file deleted successfully' }],
    };
};
