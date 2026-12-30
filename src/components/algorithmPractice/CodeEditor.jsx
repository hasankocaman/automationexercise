import { useEffect, useRef } from 'react'
import { EditorState } from '@codemirror/state'
import {
    EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers,
} from '@codemirror/view'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { HighlightStyle, bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language'
import { javascript } from '@codemirror/lang-javascript'
import { python } from '@codemirror/lang-python'
import { java } from '@codemirror/lang-java'
import { tags } from '@lezer/highlight'

// Sitedeki kod blokları iki temada da koyudur; editör de aynı.
const theme = EditorView.theme({
    '&': { backgroundColor: '#111827', color: '#e2e8f0' },
    '&.cm-focused': { outline: '2px solid #34d399', outlineOffset: '-2px' },
    '.cm-scroller': { fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: '1.6', minHeight: '18rem', maxHeight: '60vh' },
    '.cm-content': { caretColor: '#f8fafc', padding: '12px 0' },
    '.cm-cursor': { borderLeftColor: '#f8fafc' },
    '.cm-gutters': { backgroundColor: '#111827', color: '#94a3b8', border: 'none' },
    '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: '#1e293b80' },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: '#334155' },
    '&.cm-focused .cm-matchingBracket': { backgroundColor: '#065f46' },
}, { dark: true })

const highlight = HighlightStyle.define([
    { tag: tags.comment, color: '#94a3b8', fontStyle: 'italic' },
    { tag: [tags.keyword, tags.self, tags.operatorKeyword], color: '#c4b5fd' },
    { tag: [tags.string, tags.special(tags.string), tags.regexp], color: '#86efac' },
    { tag: [tags.number, tags.bool, tags.null], color: '#fdba74' },
    { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: '#7dd3fc' },
    { tag: [tags.definition(tags.variableName), tags.className], color: '#fde68a' },
])

const LANGUAGE = { js: javascript, python, java }

/**
 * Kontrolsüz editör: `initialCode` yalnızca kurulurken okunur. Dil değişince ya
 * da kod sıfırlanınca üst bileşen `key` değiştirerek yeniden kurar.
 */
export default function CodeEditor({ initialCode, lang, label, describedBy, onChange, onRun }) {
    const hostRef = useRef(null)
    const handlers = useRef({})
    handlers.current = { onChange, onRun }

    useEffect(() => {
        const view = new EditorView({
            parent: hostRef.current,
            state: EditorState.create({
                doc: initialCode,
                extensions: [
                    lineNumbers(), highlightActiveLine(), highlightActiveLineGutter(), drawSelection(), history(),
                    bracketMatching(), indentOnInput(), indentUnit.of('    '), EditorState.tabSize.of(4),
                    LANGUAGE[lang](), syntaxHighlighting(highlight), theme, EditorView.lineWrapping,
                    // Tab girinti yapar; Esc sonrası Tab editörden çıkar (CodeMirror'ın kendi davranışı).
                    keymap.of([
                        { key: 'Mod-Enter', run: () => { handlers.current.onRun(); return true } },
                        indentWithTab, ...defaultKeymap, ...historyKeymap,
                    ]),
                    EditorView.contentAttributes.of({ 'aria-label': label, 'aria-describedby': describedBy }),
                    EditorView.updateListener.of((update) => {
                        if (update.docChanged) handlers.current.onChange(update.state.doc.toString())
                    }),
                ],
            }),
        })
        return () => view.destroy()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // Mobilde 16px: daha küçüğünde iOS odaklanınca sayfayı büyütür.
    return <div ref={hostRef} className="overflow-hidden rounded-lg border border-slate-700 text-base md:text-sm" data-testid="code-editor" />
}
