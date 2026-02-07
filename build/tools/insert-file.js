import { API_BASE_URL, TOKEN } from './config.js';
export const insertFile = async (args) => {
    const { filename, Operation, TargetType, Target, requestBody, 'Target-Delimiter': targetDelimiter = '::', 'Trim-Target-Whitespace': trimTargetWhitespace = 'false', 'Content-Type': contentType = 'text/plain', 'Create-Target-If-Missing': createTargetIfMissing, } = args;
    // URL encode the filename
    const encodedFilename = encodeURIComponent(filename);
    const headers = {
        Authorization: `Bearer ${TOKEN}`,
        Operation: Operation,
        'Target-Type': TargetType,
        Target: Target,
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
    const response = await fetch(`${API_BASE_URL}/vault/${encodedFilename}`, {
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
                    text: `Failed to update file "${filename}". Status: ${response.status}. ${errorText || 'No additional error details available.'}`,
                },
            ],
        };
    }
    return {
        content: [{ type: 'text', text: `File "${filename}" updated successfully` }],
    };
};
