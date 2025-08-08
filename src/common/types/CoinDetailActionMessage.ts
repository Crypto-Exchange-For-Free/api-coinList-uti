export enum TokenDetailActionMessageType {
    error = 'error',
    created = 'created',
    updated = 'updated',
    skipped = 'skipped',
}

export interface TokenDetailActionMessage {
    row: number,
    type: TokenDetailActionMessageType,
    messages: string[]
}