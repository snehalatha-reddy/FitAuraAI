import langchain
print(f"LangChain version: {langchain.__version__}")
try:
    from langchain.memory import ConversationBufferMemory
    print("langchain.memory: success")
except ImportError as e:
    print(f"langchain.memory: failed - {e}")

try:
    from langchain_community.chat_memory import ConversationBufferMemory
    # Note: trying likely places
    print("langchain_community.chat_memory import ConversationBufferMemory: success")
except ImportError as e1:
    print(f"langchain_community.chat_memory: failed - {e1}")
    try:
        from langchain.memory.buffer import ConversationBufferMemory
        print("langchain.memory.buffer: success")
    except ImportError as e2:
         print(f"langchain.memory.buffer: failed - {e2}")

import pkgutil
print("submodules of langchain:")
for loader, module_name, is_pkg in pkgutil.walk_packages(langchain.__path__):
    if 'memory' in module_name:
        print(module_name)
