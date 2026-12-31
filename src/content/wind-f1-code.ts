export type CodeStep = { label: string; code: string }

/** How to run Wind F1, one step at a time. Keep lines under 50 characters. */
export const windF1Steps: CodeStep[] = [
  {
    label: "Load the base",
    code: `from peft import PeftModel
from transformers import (
    AutoModelForCausalLM, AutoTokenizer
)

base = "unsloth/Qwen3-8B-Base-unsloth-bnb-4bit"
model = AutoModelForCausalLM.from_pretrained(
    base, device_map="auto"
)`,
  },
  {
    label: "Add Wind F1",
    code: `wind = "tealmoon/wind-f1-8b-crisp-lora"
model = PeftModel.from_pretrained(model, wind)
tokenizer = AutoTokenizer.from_pretrained(wind)`,
  },
  {
    label: "Ask",
    code: `chat = [{"role": "user",
         "content": "3 tips for clean APIs"}]
inputs = tokenizer.apply_chat_template(
    chat, add_generation_prompt=True,
    return_dict=True, return_tensors="pt"
).to(model.device)
output = model.generate(**inputs)
print(tokenizer.decode(output[0]))`,
  },
]
