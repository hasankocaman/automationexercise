// Üç worker'ın ortak kabuğu: yükle → hazır de → gelen kodu çalıştır.
export function serve(load) {
    const post = self.postMessage.bind(self) // kullanıcı kodu self'i değiştirebilir
    load().then(
        (execute) => {
            self.onmessage = async ({ data }) => {
                post({ type: 'started', id: data.id })
                post({ type: 'done', id: data.id, result: await execute(data, (output) => post({ type: 'progress', id: data.id, output })) })
            }
            post({ type: 'ready' })
        },
        () => post({ type: 'load-error' }),
    )
}
