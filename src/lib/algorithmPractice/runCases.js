// İki worker'ın ortak döngüsü. Her testten ÖNCE haber verir: süre aşılırsa ana
// thread hangi testte takıldığını bilir ve o ana kadarki sonuçları korur.
export function runCases({ runId, code, spec, cases }, { findSyntaxError, runTest }, post) {
    post({ type: 'started', runId })
    const syntax = findSyntaxError(code)
    if (syntax) return post({ type: 'fatal', runId, error: syntax, logs: '' })
    for (let i = 0; i < cases.length; i++) {
        post({ type: 'case', runId, index: i })
        const outcome = runTest(code, spec, cases[i])
        // Kod yüklenirken hata verdiyse her test aynı hatayı tekrarlar; bir kez göster.
        if (outcome.fatal) return post({ type: 'fatal', runId, error: outcome.error, logs: outcome.logs })
        post({ type: 'result', runId, index: i, outcome })
    }
    return post({ type: 'done', runId })
}
