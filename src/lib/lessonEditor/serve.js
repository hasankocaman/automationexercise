// Üç worker'ın ortak kabuğu: yükle → hazır de → gelen kodu çalıştır.
export function serve(load) {
    const post = self.postMessage.bind(self) // kullanıcı kodu self'i değiştirebilir
    load().then(
        (execute) => {
            self.onmessage = ({ data }) => {
                post({ type: 'started', id: data.id })
                post({ type: 'done', id: data.id, result: execute(data) })
            }
            post({ type: 'ready' })
        },
        () => post({ type: 'load-error' }),
    )
}
