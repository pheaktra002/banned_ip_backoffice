export interface MessageData {
    sender: string;
    content: string;
    type?: string;
}

export interface ServerResponse {
    success: boolean;
    message?: string;
    data?: any;
    statusCode: number | string;
} 