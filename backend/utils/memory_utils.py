class MockConversationBufferMemory:
    def __init__(self, return_messages=False):
        self.history = ""

    def load_memory_variables(self, inputs):
        return {"history": self.history if self.history else "No previous conversation yet."}

    def save_context(self, inputs, outputs):
        inp = inputs.get("input", "")
        out = outputs.get("output", "")
        self.history += f"Human: {inp}\nAI: {out}\n"
