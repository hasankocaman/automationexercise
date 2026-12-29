// Canlı Kod sahnesi. Davranış Jira JQL belgelerine dayanır, çalıştırılmadı.
export default (L) => {
    const all = { c: 'project = SHOP', say: L('Projede 4 iş var. Birinin sahibi yok.', 'The project has 4 issues. One has no assignee.'), do: { show: [0, 1, 2, 3] } }
    const _l = (c, say, d = {}) => ({ c, say, do: d }), _v = (name, ...lines) => ({ name, lines })
    const _x = (file, lang, title, boxes, init, ...variants) => ({ title, file, lang, stage: 'boxes', boxes, init, variants })
    return {
        'jql-jira-query-language': {
            title: L('Ece’de olmayan işleri bul', 'Find the issues that aren’t Ece’s'), file: 'JQL', lang: 'sql', stage: 'table', init: {}, cols: ['key', 'assignee', 'status'], rows: [['SHOP-1', 'ece', 'Open'], ['SHOP-2', 'can', 'Open'], ['SHOP-3', 'EMPTY', 'Open'], ['SHOP-4', 'can', 'Done']],
            variants: [
                { name: 'assignee != ece', lines: [all, { c: 'AND assignee != ece', say: L('SHOP-3 de kayboldu. Sahibi boş olan iş, != ile eşleşmez.', 'SHOP-3 disappeared too. An issue with no assignee doesn’t match !=.'), do: { show: [1, 3], result: ['bad', L('Sahipsiz iş listede yok', 'The unassigned issue is missing')] } }] },
                { name: '… OR assignee IS EMPTY', lines: [all, { c: 'AND (assignee != ece OR assignee IS EMPTY)', say: L('Boş olanları ayrıca istedik. Parantez de şart.', 'We asked for the empty ones as well. The brackets matter too.'), do: { show: [1, 2, 3], result: ['ok', 'SHOP-2, SHOP-3, SHOP-4'] } }] },
            ],
        },
        'ci-cd-and-automation-integration': _x('terminal', 'bash', L('Commit attım, Jira’da görünmüyor', 'I made a commit, and Jira doesn’t show it'), [['g', 'Git'], ['j', 'SHOP-42']], {},
            ...[[L('anahtar yok', 'no key'), 'git commit -m "fix login"', 'fix login', [[L('commit yok', 'no commits'), 'off']], ['bad', L('Karta bağlanmadı', 'It isn’t linked to the issue')], L('Jira commit’leri mesajdaki anahtardan tanır. Burada anahtar yok.', 'Jira knows commits by the key in the message. There’s no key here.')], ['SHOP-42', 'git commit -m "SHOP-42 fix login"', 'SHOP-42 fix login', [['fix login', 'ok']], ['ok', L('Kartta görünüyor', 'You can see it on the issue')], L('Mesajdaki SHOP-42 karta bağlandı (Git ile Jira bağlantısı kurulmuşsa).', 'SHOP-42 in the message linked it to the issue (once Git is connected to Jira).')]].map(([n, c, g, j, r, say]) => _v(n, _l(c, L('Commit atıldı.', 'The commit is made.'), { hot: 'g', in: { g: [g] } }), _l('git push', say, { hot: 'j', in: { g: [g], j }, result: r })))),
        'automating-with-the-jira-rest-api': _x('terminal', 'bash', L('Şifrem doğru, Jira 401 diyor', 'My password is right, and Jira says 401'), [['k', L('Giden kimlik', 'What you send')], ['j', 'Jira Cloud']], {},
            ...[[L('şifre', 'password'), '-u me@shop.test:password', [['401', 'bad']], ['bad', '401 Unauthorized'], L('Jira Cloud API’si hesabın şifresini kabul etmez.', 'The Jira Cloud API doesn’t accept your account password.')], ['API token', '-u me@shop.test:$JIRA_TOKEN', [['200', 'ok']], ['ok', '200 OK'], L('Token’ı hesap ayarlarından alırsın. Çalınırsa yalnız onu iptal edersin.', 'You get a token in your account settings. If someone steals it, you cancel just that.')]].map(([n, c, j, r, say]) => _v(n, _l(`curl ${c} \\`, L('Kimliğini -u ile yolluyorsun.', 'You send who you are with -u.'), { hot: 'k', in: { k: [n] } }), _l('  https://shop.atlassian.net/rest/api/3/myself', say, { hot: 'j', in: { k: [n], j }, result: r })))),
    }
}
