import type { JwtVariables } from "hono/jwt";
type Variables = JwtVariables;
export interface IStatement {
    run: (params?: any) => void;
    all: (params?: any) => unknown[];
}
export interface IDB {
    prepare: (query: string) => IStatement;
}
export declare const api: import("hono/hono-base").HonoBase<{
    Variables: Variables;
}, {
    "/*": {};
} & {
    "/": {
        $get: {
            input: {};
            output: "OK";
            outputFormat: "text";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    "/authenticated": {
        $get: {
            input: {};
            output: "OK";
            outputFormat: "text";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    auth: {
        $post: {
            input: {};
            output: {
                jwt: string;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {};
            output: "Unauthorized";
            outputFormat: "text";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    question: {
        $post: {
            input: {
                json: {
                    q: string;
                    agent?: "jw" | "wmo" | "cs-wmo" | undefined;
                };
            };
            output: {
                response: string | ({
                    type: "text";
                    text: string;
                } | {
                    type: "image_url";
                    image_url: {
                        url: string;
                    };
                    detail?: "high" | "low" | "auto" | undefined;
                } | {
                    type: "audio";
                    data: string;
                    mimeType: string;
                } | {
                    type: "video";
                    data: string;
                    mimeType: string;
                } | {
                    type: "image";
                    data: string;
                    mimeType: string;
                } | {
                    type: "file";
                    data: string;
                    mimeType: string;
                })[];
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    conversations: {
        $post: {
            input: {};
            output: {
                id: string;
                createdAt: string;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    "conversations/:id": {
        $get: {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 404;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                id: string;
                messages: ({
                    content: string | ({
                        type: "text";
                        text: string;
                    } | {
                        type: "image_url";
                        image_url: {
                            url: string;
                        };
                        detail?: "high" | "low" | "auto" | undefined;
                    } | {
                        type: "audio";
                        data: string;
                        mimeType: string;
                    } | {
                        type: "video";
                        data: string;
                        mimeType: string;
                    } | {
                        type: "image";
                        data: string;
                        mimeType: string;
                    } | {
                        type: "file";
                        data: string;
                        mimeType: string;
                    })[];
                    role: import("llamaindex").MessageType;
                    options?: undefined;
                } | {
                    content: string | ({
                        type: "text";
                        text: string;
                    } | {
                        type: "image_url";
                        image_url: {
                            url: string;
                        };
                        detail?: "high" | "low" | "auto" | undefined;
                    } | {
                        type: "audio";
                        data: string;
                        mimeType: string;
                    } | {
                        type: "video";
                        data: string;
                        mimeType: string;
                    } | {
                        type: "image";
                        data: string;
                        mimeType: string;
                    } | {
                        type: "file";
                        data: string;
                        mimeType: string;
                    })[];
                    role: import("llamaindex").MessageType;
                    options?: undefined;
                }[])[];
                createdAt: string;
                updatedAt: string;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    "conversations/:id": {
        $post: {
            input: {
                json: {
                    inputText: string;
                    agent?: "jw" | "wmo" | "cs-wmo" | undefined;
                    model?: "4.1" | "qwen3" | "rate" | undefined;
                };
            } & {
                param: {
                    id: string;
                };
            };
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 404;
        } | {
            input: {
                json: {
                    inputText: string;
                    agent?: "jw" | "wmo" | "cs-wmo" | undefined;
                    model?: "4.1" | "qwen3" | "rate" | undefined;
                };
            } & {
                param: {
                    id: string;
                };
            };
            output: {
                content: string | ({
                    type: "text";
                    text: string;
                } | {
                    type: "image_url";
                    image_url: {
                        url: string;
                    };
                    detail?: "high" | "low" | "auto" | undefined;
                } | {
                    type: "audio";
                    data: string;
                    mimeType: string;
                } | {
                    type: "video";
                    data: string;
                    mimeType: string;
                } | {
                    type: "image";
                    data: string;
                    mimeType: string;
                } | {
                    type: "file";
                    data: string;
                    mimeType: string;
                })[];
                role: import("llamaindex").MessageType;
                options?: undefined;
            }[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {
                json: {
                    inputText: string;
                    agent?: "jw" | "wmo" | "cs-wmo" | undefined;
                    model?: "4.1" | "qwen3" | "rate" | undefined;
                };
            } & {
                param: {
                    id: string;
                };
            };
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 500;
        };
    };
} & {
    "conversations/:id/pick": {
        $post: {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 404;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                success: true;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    agents: {
        $get: {
            input: {};
            output: {
                agents: {
                    id: string;
                    label: string;
                }[];
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    models: {
        $get: {
            input: {};
            output: readonly [{
                readonly label: "GPT-4.1";
                readonly value: "4.1";
            }, {
                readonly label: "Qwen 3";
                readonly value: "qwen3";
            }];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    responses: {
        $get: {
            input: {};
            output: import("hono/utils/types").JSONValue[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    picks: {
        $get: {
            input: {};
            output: import("hono/utils/types").JSONValue[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    feedback: {
        $get: {
            input: {};
            output: import("hono/utils/types").JSONValue[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    feedback: {
        $post: {
            input: {
                json: {
                    messageContent: string;
                    conversationContent: any[];
                    name?: string | undefined;
                };
            };
            output: {
                success: true;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
}, "/">;
export {};
