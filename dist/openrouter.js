import { getEnv } from "@llamaindex/env";
import { Tokenizers } from "@llamaindex/env/tokenizers";
import { OpenAI } from "@llamaindex/openai";
export class Openrouter extends OpenAI {
    constructor(init) {
        const { apiKey = getEnv("OPENROUTER_API_KEY"), baseURL = "https://openrouter.ai/api/v1", additionalChatOptions, ...rest } = init ?? {};
        super({
            apiKey,
            baseURL,
            additionalChatOptions: additionalChatOptions,
            ...rest,
        });
    }
    get metadata() {
        return {
            model: this.model,
            temperature: this.temperature,
            topP: this.topP,
            maxTokens: this.maxTokens,
            contextWindow: this.maxTokens ?? 200000,
            tokenizer: Tokenizers.CL100K_BASE,
            structuredOutput: true,
        };
    }
}
