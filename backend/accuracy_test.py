# Accuracy test: ask 20 known questions and count correct answers.
import json
import urllib.request

API = "http://127.0.0.1:8000/ask"

# Each item: question, and the value that must appear in the answer.
TESTS = [
    ("total kitne order hain?", 16091),
    ("kitne order delivered hue?", 14121),
    ("kitne order cancel hue?", 452),
    ("kitne order shipped hain?", 485),
    ("processing me kitne order hain?", 289),
    ("approved kitne order hain?", 185),
    ("unavailable kitne order hain?", 243),
    ("invoiced kitne order hain?", 316),
    ("har status ke kitne order hain?", 14121),
    ("sabse zyada order kis status me hain?", "delivered"),
    ("total kitne alag customer hain?", 6000),
    ("2024 me kitne order hue?", 8121),
    ("November 2024 me kitne order hue?", 1630),
    ("har month me kitne order hue?", 1630),
    ("sabse zyada order karne wale customer ne kitne order kiye?", 12),
    ("top 5 customer kaun hain order count ke hisaab se?", 12),
    ("delivered order kitne percent hain?", 87),
    ("cancel hue order delivered se kam hain ya zyada, dono ke count batao", 452),
    ("sabse kam order kis status me hain?", "approved"),
    ("kitne order delivered nahi hue?", 1970),
]


def ask(question):
    # Send one question to the backend and return the answer rows.
    body = json.dumps({"question": question}).encode()
    req = urllib.request.Request(
        API, data=body, headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=60) as res:
        return json.loads(res.read())


passed = 0
for i, (question, expected) in enumerate(TESTS, start=1):
    try:
        result = ask(question)
        answer_text = json.dumps(result.get("rows", []))
        ok = str(expected) in answer_text
    except Exception as e:
        ok = False
        answer_text = str(e)
    print(f"{i}. {'PASS' if ok else 'FAIL'} - {question}")
    if not ok:
        print(f"   expected {expected}, got {answer_text[:200]}")
    passed += ok

print(f"\nAccuracy: {passed}/{len(TESTS)} = {passed / len(TESTS) * 100:.0f}%")