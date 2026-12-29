// Canlı Kod sahnesi. Davranış AWS CLI belgelerine dayanır, çalıştırılmadı.
export default (L) => {
    const now = ['index.html', 'login.html']
    const run = { c: 'npx playwright test   # report/', say: L('Bugünkü rapor hazır. S3’te dünden kalan cart.html de var.', 'Today’s report is ready. S3 still has cart.html from yesterday.'), do: { hot: 'pc', in: { pc: now, s3: [['index.html', 'off'], ['cart.html', 'off']] } } }
    const _l = (c, say, d = {}) => ({ c, say, do: d }), _v = (name, ...lines) => ({ name, lines })
    const _x = (file, lang, title, boxes, init, ...variants) => ({ title, file, lang, stage: 'boxes', boxes, init, variants })
    return {
        'real-world': {
            title: L('Silinen testin raporu hâlâ yayında', 'A deleted test’s report is still online'), file: 'publish.sh', lang: 'bash', stage: 'boxes', boxes: [['pc', 'report/'], ['s3', 's3://qa-reports']], init: {},
            variants: [
                { name: 'sync', lines: [run, { c: 'aws s3 sync report/ s3://qa-reports', say: L('Yenileri yükledi. Fazlalığa dokunmadı.', 'It uploaded the new files, and left the extra one alone.'), do: { hot: 's3', in: { pc: now, s3: [...now, ['cart.html', 'bad']] }, result: ['bad', L('Dünkü cart.html bugünkü sanılıyor', 'Yesterday’s cart.html looks like today’s')] } }] },
                { name: 'sync --delete', lines: [run, { c: 'aws s3 sync report/ s3://qa-reports --delete', say: L('Kaynakta olmayanı hedefte de sildi. Yanlış klasör verirsen de siler, önce --dryrun ile bak.', 'It removed what isn’t in the source. It’ll do that with the wrong folder too, so try --dryrun first.'), do: { hot: 's3', in: { pc: now, s3: now.map((x) => [x, 'ok']) }, result: ['ok', L('S3 = bugünkü rapor', 'S3 = today’s report')] } }] },
            ],
        },
        'common-aws-errors': _x('terminal', 'bash', L('Makine çalışıyor, liste boş', 'The machine is running, and the list is empty'), [['f', 'eu-central-1'], ['v', 'us-east-1']], { in: { v: ['test-runner'] } },
            _v(L('region yok', 'no region'), _l('aws configure get region\n# eu-central-1', L('Seçili yer Frankfurt.', 'The current place is Frankfurt.'), { hot: 'f' }), _l('aws ec2 describe-instances', L('Yalnız Frankfurt’a baktı. Hata yok, boş liste var.', 'It only looked in Frankfurt. No error, just an empty list.'), { hot: 'f', in: { f: [['[ ]', 'bad']], v: ['test-runner'] }, result: ['bad', '"Reservations": []'] })),
            _v('--region', _l('aws configure get region\n# eu-central-1', L('Seçili yer Frankfurt.', 'The current place is Frankfurt.'), { hot: 'f' }), _l('aws ec2 describe-instances --region us-east-1', L('Virginia’ya bakınca makine göründü.', 'Look in Virginia, and there it is.'), { hot: 'v', in: { v: [['test-runner', 'ok']] }, result: ['ok', L('1 makine bulundu', 'Found 1 machine')] }))),
        'aws-ecosystem-for-qa': _x('terminal', 'bash', L('Rapor S3’te, linki açan 403 görüyor', 'The report is in S3, and the link says 403'), [['s', 'S3'], ['k', L('Linke tıklayan', 'Who clicks the link')]], {},
            ...[[L('düz adres', 'plain address'), 'echo https://qa-reports.s3.amazonaws.com/report.html', [['403', 'bad']], ['bad', 'AccessDenied'], L('S3’e konan dosya herkese kapalıdır. Bu iyi bir şey; bucket’ı herkese açma.', 'Files in S3 are private. That’s a good thing, so don’t make the bucket public.')], ['presign', 'aws s3 presign s3://qa-reports/report.html \\\n  --expires-in 3600', [[L('açıldı', 'opened'), 'ok']], ['ok', L('1 saat geçerli bir link', 'A link that works for 1 hour')], L('İmzalı link, tek dosyayı bir süreliğine açar. Sonra kendiliğinden kapanır.', 'A signed link opens one file for a while. Then it stops working by itself.')]].map(([n, c, k, r, say]) => _v(n, _l('aws s3 cp report.html s3://qa-reports/', L('Rapor yüklendi.', 'The report is uploaded.'), { hot: 's', in: { s: ['report.html'] } }), _l(c, say, { hot: 'k', in: { s: ['report.html'], k }, result: r })))),
    }
}
