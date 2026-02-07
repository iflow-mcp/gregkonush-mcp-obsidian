import { API_BASE_URL, TOKEN } from './config.js';
export const insertActiveFile = async (args) => {
    const { Operation, TargetType, Target, requestBody, 'Target-Delimiter': targetDelimiter = '::', 'Trim-Target-Whitespace': trimTargetWhitespace = 'false', 'Content-Type': contentType = 'text/markdown', 'Create-Target-If-Missing': createTargetIfMissing, } = args;
    // Ensure requestBody is not undefined
    if (!requestBody) {
        return {
            content: [
                {
                    type: 'text',
                    text: 'Error: requestBody is required and cannot be empty',
                },
            ],
        };
    }
    try {
        const headers = {
            Authorization: `Bearer ${TOKEN}`,
            Operation,
            'Target-Type': TargetType,
            Target,
            'Content-Type': contentType,
        };
        if (targetDelimiter !== '::') {
            headers['Target-Delimiter'] = targetDelimiter;
        }
        if (trimTargetWhitespace !== 'false') {
            headers['Trim-Target-Whitespace'] = trimTargetWhitespace;
        }
        if (createTargetIfMissing) {
            headers['Create-Target-If-Missing'] = createTargetIfMissing;
        }
        const response = await fetch(`${API_BASE_URL}/active`, {
            method: 'PATCH',
            headers,
            body: requestBody,
        });
        if (!response.ok) {
            const errorText = await response.text();
            return {
                content: [
                    {
                        type: 'text',
                        text: `Failed to update active file. Status: ${response.status}. ${errorText}`,
                    },
                ],
            };
        }
        return {
            content: [{ type: 'text', text: 'Active file updated successfully' }],
        };
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return {
            content: [
                {
                    type: 'text',
                    text: `Error in insertActiveFile: ${errorMessage}`,
                },
            ],
        };
    }
};
