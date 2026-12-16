# ARA 145 — Finanças do Zero
.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara145 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara145 demo

grafico:
	./bin/ara145 grafico assets/grafico.svg

serve:
	./bin/ara145 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara145 grafico /tmp/ara145-grafico-check.svg
	diff assets/grafico.svg /tmp/ara145-grafico-check.svg
	./bin/ara145 demo > /dev/null
	./bin/ara145 planejar exemplo/orcamento.json > /dev/null

clean:
	rm -rf node_modules dist
