// Canlı Kod sahnesi. Davranış Azure Pipelines belgelerine dayanır, çalıştırılmadı.
export default (L) => {
    const t = [L('test: 1 kaldı', 'test: 1 failed'), 'bad']
    const run = { c: '- script: mvn test', say: L('Bir test kaldı, adım kırmızı oldu.', 'A test failed, so the step went red.'), do: { hot: 'st', in: { st: [t] } } }
    const _l = (c, say, d = {}) => ({ c, say, do: d }), _v = (name, ...lines) => ({ name, lines })
    const _x = (file, lang, title, boxes, init, ...variants) => ({ title, file, lang, stage: 'boxes', boxes, init, variants })
    return {
        'real-world': {
            title: L('Test kaldı, raporu da gelmedi', 'The test failed, and there’s no report either'), file: 'azure-pipelines.yml', lang: 'yaml', stage: 'boxes', boxes: [['st', L('Adımlar', 'Steps')], ['tab', L('Tests sekmesi', 'Tests tab')]], init: {},
            variants: [
                { name: L('condition yok', 'No condition'), lines: [run, { c: '- task: PublishTestResults@2', say: L('Bir adım kalınca sonrakiler atlanır. Rapora en çok bu anda ihtiyacın vardı.', 'When a step fails, the next ones are skipped. This is exactly when you needed the report.'), do: { hot: 'tab', in: { st: [t, [L('publish: atlandı', 'publish: skipped'), 'off']], tab: [[L('(boş)', '(empty)'), 'bad']] }, result: ['bad', L('Hangi test kaldı, belli değil', 'No way to tell which test failed')] } }] },
                { name: 'succeededOrFailed()', lines: [run, { c: '- task: PublishTestResults@2\n  condition: succeededOrFailed()', say: L('Önceki adım kalsa da çalıştı. Pipeline yine kırmızı, ama nedeni görünüyor.', 'It ran even though the step before it failed. The pipeline is still red, but you can see why.'), do: { hot: 'tab', in: { st: [t, ['publish ✔', 'ok']], tab: ['login ✔', ['cart ✘', 'bad']] }, result: ['ok', L('cart kaldı, nedeni ekranda', 'cart failed, and the reason is there')] } }] },
            ],
        },
        'common-azure-errors': _x('azure-pipelines.yml', 'yaml', L('Değişken bir sonraki adımda boş', 'The variable is empty in the next step'), [['a', L('1. adım', 'Step 1')], ['b', L('2. adım', 'Step 2')]], {},
            _v('export', _l('- script: export BUILD=42', L('Her adım kendi terminalinde çalışır. Terminal kapanınca değişken de gider.', 'Each step runs in its own terminal. When it closes, the variable goes with it.'), { hot: 'a', in: { a: ['BUILD=42'] } }), _l('- script: echo "build $BUILD"', L('Yeni terminal bu adı hiç duymadı.', 'The new terminal has never heard of it.'), { hot: 'b', in: { a: [['BUILD=42', 'off']], b: [['build ', 'bad']] }, result: ['bad', 'build '] })),
            _v('task.setvariable', _l('- script: echo "##vso[task.setvariable variable=BUILD]42"', L('Bu yazıyı Azure okur ve değeri sonraki adımlar için saklar.', 'Azure reads this text, and keeps the value for the next steps.'), { hot: 'a', in: { a: ['BUILD=42'] } }), _l('- script: echo "build $(BUILD)"', L('Azure değeri yerine koydu.', 'Azure put the value in.'), { hot: 'b', in: { a: ['BUILD=42'], b: [['build 42', 'ok']] }, result: ['ok', 'build 42'] }))),
        'azure-ecosystem-for-qa': _x('azure-pipelines.yml', 'yaml', L('Testler kaldı, Tests sekmesi boş', 'Tests failed, and the Tests tab is empty'), [['s', L('Adım', 'Step')], ['t', L('Tests sekmesi', 'Tests tab')]], {},
            ...[[L('olduğu gibi', 'as it is'), '- task: PublishTestResults@2', [[L('boş', 'empty'), 'bad']], ['bad', L('Hangi test kaldı, belli değil', 'You can’t tell which test failed')], L('Önceki adım kalınca bu adım atlandı.', 'The step before it failed, so this one was skipped.')], ['succeededOrFailed()', '- task: PublishTestResults@2\n  condition: succeededOrFailed()', [['2 ✘', 'bad'], ['22 ✓', 'ok']], ['ok', L('Kalan iki testin adı görünüyor', 'You can see the two that failed')], L('Geçse de kalsa da çalış dedik.', 'We told it to run whether they pass or fail.')]].map(([n, c, t, r, say]) => _v(n, _l('- script: mvn test', L('24 testin 2’si kaldı.', '2 of the 24 tests failed.'), { hot: 's', in: { s: [['✘', 'bad']] } }), _l(c, say, { hot: 't', in: { s: [['✘', 'bad']], t }, result: r })))),
    }
}
