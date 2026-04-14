import { OpenAI } from "@llamaindex/openai";
import type { LLMMetadata } from "llamaindex";
export declare class Openrouter extends OpenAI {
    constructor(init?: Omit<Partial<OpenAI>, "session" | "additionalChatOptions"> & {
        additionalChatOptions?: {
            provider?: {
                sort?: "throughput" | "latency";
            };
        };
    });
    get metadata(): LLMMetadata;
}
