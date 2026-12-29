d2-b.json 16: python -m venv .venv   <<Crie um ambiente virtual com `python -m venv .venv`.>>
d2-b.json 16: pip install azure-ai-projects azure-identity   <<Execute `pip install azure-ai-projects azure-identity`.>>
d2-b.json 16: pip show azure-ai-projects   <<Confirme a versão com `pip show azure-ai-projects`.>>
d2-b.json 17: from azure.ai.projects import AIProjectClient   <<Importe com `from azure.ai.projects import AIProjectClient`.>>
d2-b.json 19: az login   <<Execute `az login`.>>
d2-b.json 19: az account show   <<Confirme a conta com `az account show`.>>
d2-b.json 20: openai = project.get_openai_client()   <<Execute `openai = project.get_openai_client()`.>>
d2-b.json 20: openai.responses.create(model="IMPLANTACAO", input="TEXTO")   <<Chame `openai.responses.create(model="IMPLANTACAO", input="TEXTO")`.>>
d2-b.json 25: instructions="Responda como pirata"   <<Repita com `instructions="Responda como pirata"`.>>
d2-c.json 1: client.chat.completions.create(model="IMPLANTACAO", messages=MENSAGENS)   <<Chame `client.chat.completions.create(model="IMPLANTACAO", messages=MENSAGENS)`.>>
d2-c.json 2: OpenAI(base_url="https://RECURSO.openai.azure.com/openai/v1/", api_key=CHAVE)   <<Crie `OpenAI(base_url="https://RECURSO.openai.azure.com/openai/v1/", api_key=CHAVE)`.>>
d2-c.json 4: az account show   <<Confirme a conta com `az account show`.>>
d2-c.json 5: input("Você: ")   <<Leia a entrada com `input("Você: ")`.>>
d2-c.json 5: if texto.lower() == "sair": break   <<Teste `if texto.lower() == "sair": break`.>>
d2-c.json 26: project.agents.create_version(agent_name="NOME", definition=PromptAgentDefinition(model="IMPLANTACAO", instructions="TEXTO"))   <<Chame `project.agents.create_version(agent_name="NOME", definition=PromptAgentDefinition(m>>
d2-d.json 0: pip install azure-ai-textanalytics   <<Instale com `pip install azure-ai-textanalytics`.>>
d2-d.json 4: recognize_pii_entities(documents, language="pt")   <<Chame `recognize_pii_entities(documents, language="pt")`.>>
d2-d.json 11: pip install azure-ai-textanalytics   <<Execute `pip install azure-ai-textanalytics`.>>
d2-d.json 11: TextAnalyticsClient(endpoint=ENDERECO, credential=CREDENCIAL)   <<Crie `TextAnalyticsClient(endpoint=ENDERECO, credential=CREDENCIAL)`.>>
d2-d.json 12: for doc in resultado   <<Percorra o resultado com `for doc in resultado`.>>
d2-d.json 17: {"type": "input_audio", "input_audio": {"data": AUDIO, "format": "wav"}}   <<Monte o item `{"type": "input_audio", "input_audio": {"data": AUDIO, "format": "wav"}}`.>>
d2-d.json 19: dados = base64.b64decode(completion.choices[0].message.audio.data)   <<Execute `dados = base64.b64decode(completion.choices[0].message.audio.data)`.>>
d2-d.json 19: open("resposta.wav", "wb").write(dados)   <<Grave com `open("resposta.wav", "wb").write(dados)`.>>
d2-d.json 27: pip install azure-cognitiveservices-speech   <<Execute `pip install azure-cognitiveservices-speech`.>>
d2-d.json 27: import azure.cognitiveservices.speech as speechsdk   <<Importe com `import azure.cognitiveservices.speech as speechsdk`.>>
d2-d.json 28: SpeechConfig(subscription=CHAVE, endpoint=ENDERECO)   <<Crie `SpeechConfig(subscription=CHAVE, endpoint=ENDERECO)`.>>
d2-e.json 13: {"type": "input_text", "text": "PERGUNTA"}   <<Monte `content` com `{"type": "input_text", "text": "PERGUNTA"}`.>>
d2-e.json 13: {"type": "input_image", "image_url": "URL"}   <<Acrescente `{"type": "input_image", "image_url": "URL"}`.>>
d2-e.json 16: "detail": "low"   <<Envie a foto com `"detail": "low"`.>>
d2-e.json 16: "detail": "high"   <<Repita com `"detail": "high"`.>>
d2-e.json 17: "detail": "high"   <<Envie com `"detail": "high"`.>>
d2-e.json 26: open("saida.png", "wb")   <<Grave com `open("saida.png", "wb")`.>>
d2-f.json 2: client.images.edit(model="IMPLANTACAO", image=open("sala.png", "rb"), prompt="Acrescente um vaso sobre a mesa")   <<Chame `client.images.edit(model="IMPLANTACAO", image=open("sala.png", "rb"), prompt="Acres>>
d2-f.json 11: client.videos.create(model="IMPLANTACAO", prompt="TEXTO")   <<Crie o trabalho com `client.videos.create(model="IMPLANTACAO", prompt="TEXTO")`.>>
d2-f.json 12: client.videos.remix(video_id="ID", prompt="MUDANCA")   <<Chame `client.videos.remix(video_id="ID", prompt="MUDANCA")`.>>
d2-g.json 9: "method": "extract"   <<Defina o campo com `"method": "extract"`.>>
d2-g.json 10: "method": "classify"   <<Defina `"method": "classify"`.>>
d2-g.json 11: "method": "generate"   <<Defina o campo com `"method": "generate"`.>>
d2-g.json 15: "baseAnalyzerId": "prebuilt-document"   <<Crie o JSON com `"baseAnalyzerId": "prebuilt-document"`.>>
d2-g.json 16: "type": "array"   <<Defina o campo com `"type": "array"`.>>
d2-g.json 16: "type": "object"   <<Em `items`, use `"type": "object"` com as propriedades.>>
d2-g.json 18: "baseAnalyzerId": "prebuilt-image"   <<Crie o analisador com `"baseAnalyzerId": "prebuilt-image"`.>>
d2-g.json 28: "enableSegment": true   <<Use `"enableSegment": true`.>>
d2-h.json 1: "locales": ["pt-BR"]   <<Inclua `"locales": ["pt-BR"]` em `config`.>>
d2-h.json 3: pip install azure-ai-contentunderstanding azure-identity   <<Execute `pip install azure-ai-contentunderstanding azure-identity`.>>
d2-h.json 4: poller = client.begin_analyze(analyzer_id="prebuilt-invoice", inputs=[AnalysisInput(url="URL")])   <<Execute `poller = client.begin_analyze(analyzer_id="prebuilt-invoice", inputs=[AnalysisInp>>
d2-h.json 4: result = poller.result()   <<Execute `result = poller.result()`.>>
d2-h.json 7: open("nota.pdf", "rb").read()   <<Leia o arquivo com `open("nota.pdf", "rb").read()`.>>
d2-h.json 7: client.begin_analyze_binary(analyzer_id="prebuilt-invoice", binary_input=DADOS)   <<Chame `client.begin_analyze_binary(analyzer_id="prebuilt-invoice", binary_input=DADOS)`.>>
d2-h.json 9: doc = result.contents[0]   <<Leia `doc = result.contents[0]`.>>
d2-h.json 9: campo = doc.fields.get("CustomerName")   <<Execute `campo = doc.fields.get("CustomerName")`.>>