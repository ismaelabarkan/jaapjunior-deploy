import { Anthropic } from "@llamaindex/anthropic";
import { OpenAI } from "@llamaindex/openai";
import { type ChatMessage, VectorStoreIndex } from "llamaindex";
import type { IDB } from "./api.js";
import { Openrouter } from "./openrouter.js";
export declare const llms: {
    "4.1": () => OpenAI;
    qwen3: () => Openrouter;
    "haiku-4.5": () => Anthropic;
};
interface AgentConfig {
    collectionName: string;
    dataPath: string;
    promptPath: string;
    model: keyof typeof llms;
}
declare class Agent {
    index: VectorStoreIndex;
    model: keyof typeof llms;
    prompt: string;
    private constructor();
    static fromConfig(config: AgentConfig): Promise<Agent>;
    query(q: string, chatHistory: ChatMessage[], db: IDB, model?: keyof typeof llms): Promise<import("llamaindex").EngineResponse>;
}
export declare const agents: {
    jw: () => Promise<Agent>;
    wmo: () => Promise<Agent>;
    "cs-wmo": () => Promise<Agent>;
};
export {};
