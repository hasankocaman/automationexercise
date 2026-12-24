// src/components/TopicIcon.jsx
// Lightweight, zero-network-latency vector brand & topic icons for LearnQA.dev lessons.
// Accepts any lesson route (including nested section URLs like "/java/interview-questions")
// and renders its corresponding 24x24 vector mark.

function baseRoute(route) {
    if (!route || typeof route !== 'string') return ''
    const first = route.split('?')[0].split('#')[0].split('/').filter(Boolean)[0]
    return first ? `/${first}` : ''
}

// Referans belgeleri ait oldukları dersin simgesini kullanır.
const ICON_ALIASES = {
    '/java-document': '/java',
    '/git-document': '/git-github',
    '/qa-shop-api': '/qa-shop-spec',
}

export default function TopicIcon({ route, className = 'w-4 h-4' }) {
    const raw = baseRoute(route)
    const key = ICON_ALIASES[raw] || raw
    const common = {
        viewBox: '0 0 24 24',
        fill: 'none',
        xmlns: 'http://www.w3.org/2000/svg',
        'aria-hidden': 'true',
        className: `inline-block flex-shrink-0 ${className}`,
    }

    switch (key) {
        case '/java':
            return (
                <svg {...common}>
                    {/* Steam waves (Java red/orange) */}
                    <path d="M10.2 3.2C11.6 4.7 9 6 10.3 7.6" stroke="#E76F00" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M13.8 2.5C15.3 4.3 12.4 5.7 13.8 7.6" stroke="#E76F00" strokeWidth="1.7" strokeLinecap="round" />
                    {/* Cup & handle (Java blue) */}
                    <path d="M6.5 9.8H16.2V14.2C16.2 16.9 14 19 11.35 19C8.7 19 6.5 16.9 6.5 14.2V9.8Z" fill="#5382A1" />
                    <path d="M16.2 11H18C19.3 11 20.2 11.9 20.2 13.1C20.2 14.3 19.3 15.2 18 15.2H16.2" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
                    {/* Saucer */}
                    <path d="M4.5 20.8H18.2" stroke="#E76F00" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
            )

        case '/python':
            return (
                <svg {...common}>
                    {/* Top blue snake */}
                    <path d="M11.9 2.5C8.5 2.5 8.7 4 8.7 4V6.2H12.1V7H6.6C6.6 7 4 6.7 4 10.3C4 13.9 6.3 13.7 6.3 13.7H7.8V11.6C7.8 11.6 7.7 9.3 10.1 9.3H14.2C14.2 9.3 16.3 9.3 16.3 7.2V4.5C16.3 4.5 16.6 2.5 11.9 2.5Z" fill="#3776AB" />
                    <circle cx="10.2" cy="4.4" r="0.85" fill="#FFFFFF" />
                    {/* Bottom yellow snake */}
                    <path d="M12.1 21.5C15.5 21.5 15.3 20 15.3 20V17.8H11.9V17H17.4C17.4 17 20 17.3 20 13.7C20 10.1 17.7 10.3 17.7 10.3H16.2V12.4C16.2 12.4 16.3 14.7 13.9 14.7H9.8C9.8 14.7 7.7 14.7 7.7 16.8V19.5C7.7 19.5 7.4 21.5 12.1 21.5Z" fill="#FFD43B" />
                    <circle cx="13.8" cy="19.6" r="0.85" fill="#1E293B" />
                </svg>
            )

        case '/typescript':
            return (
                <svg {...common}>
                    <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
                    <path d="M6.8 10.3H12.4M9.6 10.3V17.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                    <path d="M18.1 11.3C17.6 10.7 16.9 10.4 16.1 10.4C14.9 10.4 14.1 11.1 14.1 12.1C14.1 13 14.7 13.4 16 13.9C17.4 14.4 18.2 14.9 18.2 16C18.2 17.1 17.2 17.8 15.8 17.8C14.8 17.8 14 17.4 13.5 16.7" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
            )

        case '/javascript':
            return (
                <svg {...common}>
                    <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
                    <path d="M11 10.2V15.6C11 16.9 10.2 17.6 9 17.6C8.1 17.6 7.5 17.1 7.2 16.4" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
                    <path d="M18.2 11.2C17.7 10.6 17 10.3 16.2 10.3C15 10.3 14.2 11 14.2 12C14.2 12.9 14.8 13.3 16.1 13.8C17.5 14.3 18.3 14.8 18.3 15.9C18.3 17 17.3 17.7 15.9 17.7C14.9 17.7 14.1 17.3 13.6 16.6" stroke="#1E293B" strokeWidth="1.95" strokeLinecap="round" />
                </svg>
            )

        case '/sql':
            return (
                <svg {...common}>
                    <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#0284C7" />
                    <path d="M4.5 5.5V12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12V5.5" stroke="#0284C7" strokeWidth="1.9" />
                    <path d="M4.5 12V18.5C4.5 20.16 7.86 21.5 12 21.5C16.14 21.5 19.5 20.16 19.5 18.5V12" stroke="#0284C7" strokeWidth="1.9" />
                    <ellipse cx="12" cy="5.5" rx="7.5" ry="3" stroke="#0369A1" strokeWidth="1.6" fill="#38BDF8" />
                </svg>
            )

        case '/selenium':
            return (
                <svg {...common}>
                    <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#43B02A" />
                    <path d="M16.5 5.2L18.2 7L21 4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10.4 10.2C9.9 9.6 9.1 9.3 8.3 9.3C7.1 9.3 6.3 10 6.3 10.9C6.3 11.8 6.9 12.2 8.2 12.7C9.5 13.1 10.3 13.7 10.3 14.8C10.3 15.9 9.4 16.7 8 16.7C7 16.7 6.2 16.3 5.7 15.6" stroke="#FFFFFF" strokeWidth="1.85" strokeLinecap="round" />
                    <path d="M12.7 13.6H17.3C17.3 11.8 16.2 10.7 14.9 10.7C13.5 10.7 12.5 11.8 12.5 13.7C12.5 15.5 13.6 16.7 15.2 16.7C16 16.7 16.7 16.4 17.2 15.9" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
            )

        case '/playwright':
            return (
                <svg {...common}>
                    {/* Back red theater mask */}
                    <path d="M12.5 5.2L19.8 6.6V12.5C19.8 16.2 16.9 19 13.8 19.6C11.4 18.2 10.5 15.6 11.2 12.3L12.5 5.2Z" fill="#E2574C" />
                    <circle cx="14.7" cy="10.4" r="1" fill="#FFFFFF" />
                    <circle cx="17.5" cy="11" r="1" fill="#FFFFFF" />
                    <path d="M14.3 14.8C15.2 14 16.4 14.1 17.2 15.1" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
                    {/* Front green theater mask */}
                    <path d="M4.2 6.8L12.2 5.2V11.8C12.2 15.8 9.4 18.8 6.4 19.5C4.6 17.9 4.2 15.3 4.2 12.2V6.8Z" fill="#2EAD33" />
                    <circle cx="6.7" cy="10.6" r="1" fill="#FFFFFF" />
                    <circle cx="9.7" cy="10.1" r="1" fill="#FFFFFF" />
                    <path d="M6.4 13.8C7.3 14.9 8.8 14.8 9.8 13.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
            )

        case '/cypress':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#1B1E2E" stroke="#00BF88" strokeWidth="2.1" />
                    <path d="M10.4 9.7C9.8 9.2 9.1 9 8.4 9C6.9 9 5.9 10.2 5.9 12C5.9 13.8 6.9 15 8.4 15C9.1 15 9.8 14.7 10.4 14.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M12.6 9.3L14.8 14.6L17.1 9.3M14.8 14.6L13.8 17.2" stroke="#00BF88" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/postman':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
                    <path d="M7.5 16.5L16.2 7.8M16.2 7.8H11.6M16.2 7.8V12.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="8.2" cy="15.8" r="1.5" fill="#FFFFFF" />
                </svg>
            )

        case '/api-testing':
            return (
                <svg {...common}>
                    <rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
                    <path d="M7.5 9.5L5 12L7.5 14.5M16.5 9.5L19 12L16.5 14.5M13.2 8.5L10.8 15.5" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/rest-assured':
            return (
                <svg {...common}>
                    <rect x="2.5" y="3" width="19" height="18" rx="4" fill="#16A34A" />
                    <path d="M7.5 8C6.3 8 5.8 8.7 5.8 9.8V10.7C5.8 11.4 5.3 12 4.6 12C5.3 12 5.8 12.6 5.8 13.3V14.2C5.8 15.3 6.3 16 7.5 16" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M16.5 8C17.7 8 18.2 8.7 18.2 9.8V10.7C18.2 11.4 18.7 12 19.4 12C18.7 12 18.2 12.6 18.2 13.3V14.2C18.2 15.3 17.7 16 16.5 16" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M9.5 12.2L11.2 13.9L14.6 10.3" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/bruno':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12.5" r="8.5" fill="#F59E0B" />
                    <path d="M6.2 6.5L4.5 10.8L8.8 8.2Z" fill="#B45309" />
                    <path d="M17.8 6.5L19.5 10.8L15.2 8.2Z" fill="#B45309" />
                    <circle cx="9.4" cy="11.8" r="1.1" fill="#1E293B" />
                    <circle cx="14.6" cy="11.8" r="1.1" fill="#1E293B" />
                    <ellipse cx="12" cy="14.3" rx="1.6" ry="1.1" fill="#1E293B" />
                </svg>
            )

        case '/jmeter':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.9" />
                    <path d="M6.8 15.5A6 6 0 0 1 17.2 15.5" stroke="#DC2626" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M12 14.5L15.6 9.5" stroke="#B91C1C" strokeWidth="2.1" strokeLinecap="round" />
                    <circle cx="12" cy="14.5" r="1.6" fill="#DC2626" />
                </svg>
            )

        case '/git-github':
            return (
                <svg {...common}>
                    <rect x="12" y="2.2" width="13.8" height="13.8" rx="2.4" transform="rotate(45 12 2.2)" fill="#F05032" />
                    <path d="M9.5 7.5L14.5 12.5M12 10V15.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="12" cy="10" r="1.5" fill="#FFFFFF" />
                    <circle cx="14.5" cy="12.5" r="1.5" fill="#FFFFFF" />
                    <circle cx="12" cy="15.5" r="1.5" fill="#FFFFFF" />
                </svg>
            )

        case '/linux':
            return (
                <svg {...common}>
                    {/* Tux penguin silhouette */}
                    <ellipse cx="12" cy="14" rx="6.2" ry="7.5" fill="#1E293B" />
                    <ellipse cx="12" cy="15" rx="3.8" ry="5.2" fill="#F8FAFC" />
                    <circle cx="12" cy="7.2" r="4.2" fill="#1E293B" />
                    <circle cx="10.6" cy="6.8" r="1" fill="#FFFFFF" />
                    <circle cx="13.4" cy="6.8" r="1" fill="#FFFFFF" />
                    <path d="M10.5 8.6L12 10L13.5 8.6Z" fill="#F59E0B" />
                    <ellipse cx="9" cy="21" rx="2.2" ry="1" fill="#F59E0B" />
                    <ellipse cx="15" cy="21" rx="2.2" ry="1" fill="#F59E0B" />
                </svg>
            )

        case '/docker':
            return (
                <svg {...common}>
                    {/* Containers */}
                    <rect x="5.5" y="8.5" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
                    <rect x="8.6" y="8.5" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
                    <rect x="11.7" y="8.5" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
                    <rect x="8.6" y="5.6" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
                    <rect x="11.7" y="5.6" width="2.6" height="2.4" rx="0.4" fill="#2496ED" />
                    {/* Whale body */}
                    <path d="M3 12.2H16.8C17.5 11.1 18.7 10.6 20 10.8C19.7 12 20.4 13 21.5 13.3C20.5 14.5 19.1 14.8 17.8 14.6C16.8 17.8 13.8 19.5 9.6 19.5C5.5 19.5 3 16.9 3 12.2Z" fill="#2496ED" />
                    <circle cx="7" cy="15.2" r="0.9" fill="#FFFFFF" />
                </svg>
            )

        case '/jenkins':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#D33833" />
                    <circle cx="12" cy="11.5" r="5.6" fill="#FDE68A" />
                    <path d="M9.5 17.2L12 15.8L14.5 17.2L12 18.6Z" fill="#1E293B" />
                    <circle cx="10.4" cy="10.8" r="0.8" fill="#1E293B" />
                    <circle cx="13.6" cy="10.8" r="0.8" fill="#1E293B" />
                    <path d="M10.4 13.2C11.2 13.9 12.8 13.9 13.6 13.2" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
            )

        case '/kubernetes':
            return (
                <svg {...common}>
                    <polygon points="12,2.2 19.8,6 21.6,14.3 16.3,21 7.7,21 2.4,14.3 4.2,6" fill="#326CE5" />
                    <circle cx="12" cy="12" r="4.2" stroke="#FFFFFF" strokeWidth="1.6" />
                    <circle cx="12" cy="12" r="1.3" fill="#FFFFFF" />
                    <path d="M12 5.8V7.8M12 16.2V18.2M5.8 12H7.8M16.2 12H18.2M7.6 7.6L9 9M15 15L16.4 16.4M16.4 7.6L15 9M9 15L7.6 16.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            )

        case '/kafka':
            return (
                <svg {...common}>
                    <circle cx="9.2" cy="12" r="3" stroke="#6366F1" strokeWidth="2" />
                    <circle cx="16.5" cy="5.5" r="2.2" stroke="#6366F1" strokeWidth="1.9" />
                    <circle cx="16.5" cy="18.5" r="2.2" stroke="#6366F1" strokeWidth="1.9" />
                    <circle cx="9.2" cy="4.2" r="1.8" fill="#6366F1" />
                    <circle cx="9.2" cy="19.8" r="1.8" fill="#6366F1" />
                    <path d="M9.2 6V9M9.2 15V18M11.6 10.1L14.8 7.1M11.6 13.9L14.8 16.9" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
            )

        case '/aws':
            return (
                <svg {...common}>
                    <rect x="2.2" y="3.5" width="19.6" height="17" rx="3.5" fill="#1E293B" />
                    <text x="12" y="12.6" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="800" fontFamily="Inter, sans-serif">AWS</text>
                    <path d="M6.2 15.6C9.5 18 14.5 18 17.8 15.6" stroke="#FF9900" strokeWidth="1.9" strokeLinecap="round" />
                    <path d="M16.4 14.8L18.2 15.4L17.4 17.1" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/azure':
            return (
                <svg {...common}>
                    <path d="M13.2 3.2L5.2 17.8H9.8L15.2 7.4L13.2 3.2Z" fill="#0078D4" />
                    <path d="M14 9.2L10.2 16.2L13.6 19.8H20.2L14 9.2Z" fill="#38BDF8" />
                </svg>
            )

        case '/jira':
            return (
                <svg {...common}>
                    <path d="M12.3 3.2L5.2 10.3L9 14.1L12.3 10.8L15.6 14.1L19.4 10.3L12.3 3.2Z" fill="#2684FF" />
                    <path d="M12.3 10.8L8.8 14.3L12.3 17.8L15.8 14.3L12.3 10.8Z" fill="#0052CC" />
                </svg>
            )

        case '/appium':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8" />
                    <path d="M12 5.5C15.5 5.5 17 8.5 14.5 12H12V5.5Z" fill="#06B6D4" />
                    <path d="M17.6 15.2C15.8 18.2 12.5 18 10.8 14.2L12 12L17.6 15.2Z" fill="#7C3AED" />
                    <path d="M6.4 15.2C4.7 12.2 6.5 9.2 10.8 9.8L12 12L6.4 15.2Z" fill="#EC4899" />
                </svg>
            )

        case '/maestro':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8" />
                    <rect x="8.4" y="5.6" width="7.2" height="12.8" rx="1.6" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.4" />
                    <path d="M10.2 13.6V9.6L13.4 8.8V12.8" stroke="#C026D3" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="9.6" cy="13.8" r="0.9" fill="#C026D3" />
                    <circle cx="12.8" cy="13" r="0.9" fill="#C026D3" />
                </svg>
            )

        case '/browserstack':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#F97316" />
                    <circle cx="12" cy="12" r="6.2" fill="#0EA5E9" />
                    <circle cx="12" cy="12" r="3.3" fill="#22C55E" />
                    <circle cx="13" cy="11" r="1.2" fill="#FFFFFF" />
                </svg>
            )

        case '/gauge':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.9" />
                    <path d="M6.5 14.5A5.8 5.8 0 1 1 17.5 14.5" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M12 13L15.2 9.2" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="12" cy="13" r="1.5" fill="#D97706" />
                </svg>
            )

        case '/claude-ai':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#FFF7ED" stroke="#D97757" strokeWidth="1.7" />
                    <path d="M12 5.2V18.8M5.2 12H18.8M7.2 7.2L16.8 16.8M16.8 7.2L7.2 16.8" stroke="#D97757" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="12" cy="12" r="2.1" fill="#D97757" />
                </svg>
            )

        case '/llm-agents':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="3.2" fill="#7C3AED" />
                    <circle cx="5.2" cy="7.5" r="2" fill="#0EA5E9" />
                    <circle cx="18.8" cy="7.5" r="2" fill="#0EA5E9" />
                    <circle cx="5.2" cy="16.5" r="2" fill="#14B8A6" />
                    <circle cx="18.8" cy="16.5" r="2" fill="#14B8A6" />
                    <path d="M7 8.6L9.4 10.3M17 8.6L14.6 10.3M7 15.4L9.4 13.7M17 15.4L14.6 13.7" stroke="#7C3AED" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
            )

        case '/security':
            return (
                <svg {...common}>
                    <path d="M12 2.8L19.2 5.8V11.6C19.2 16.2 16.1 19.7 12 21.2C7.9 19.7 4.8 16.2 4.8 11.6V5.8L12 2.8Z" fill="#DC2626" />
                    <rect x="9.2" y="11.2" width="5.6" height="4.6" rx="1" fill="#FFFFFF" />
                    <path d="M10.3 11.2V9.6C10.3 8.6 11 7.9 12 7.9C13 7.9 13.7 8.6 13.7 9.6V11.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
            )

        case '/qa-frontend':
            return (
                <svg {...common}>
                    <rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="#E34F26" />
                    <path d="M8.5 9.5L5.8 12L8.5 14.5M15.5 9.5L18.2 12L15.5 14.5M13 8.6L11 15.4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/algorithms':
        case '/advanced-algorithms':
            return (
                <svg {...common}>
                    <rect x="9.2" y="2.8" width="5.6" height="4.2" rx="1.2" fill="#7C3AED" />
                    <rect x="3.2" y="16.2" width="5.6" height="4.4" rx="1.2" fill="#2563EB" />
                    <rect x="15.2" y="16.2" width="5.6" height="4.4" rx="1.2" fill="#0F766E" />
                    <path d="M12 7V11.5M12 11.5H6V16.2M12 11.5H18V16.2" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/what-is-testing':
            return (
                <svg {...common}>
                    <path d="M12 2.8L19.2 5.8V11.6C19.2 16.2 16.1 19.7 12 21.2C7.9 19.7 4.8 16.2 4.8 11.6V5.8L12 2.8Z" fill="#2563EB" />
                    <path d="M8.8 12.2L11 14.4L15.4 9.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/manual-testing':
            return (
                <svg {...common}>
                    <rect x="4.5" y="3.2" width="13" height="17.6" rx="2.5" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                    <path d="M8 8.5L9.4 9.9L12.2 7.2M8 13.5H13.5M8 16.8H11.5" stroke="#0891B2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="16.8" cy="16.5" r="3.2" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" />
                    <path d="M19.2 18.9L21 20.7" stroke="#0F766E" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
            )

        case '/test-automation':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="8.8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.9" />
                    <polygon points="10.2,8.5 16.2,12 10.2,15.5" fill="#2563EB" />
                </svg>
            )

        case '/qa-shop':
        case '/qa-shop-spec':
        case '/qa-shop-backlog':
        case '/qa-shop-setup':
            return (
                // Alışveriş arabası: önceki çanta (gövde + üstte sap + tik) 14 px'te asma
                // kilide benziyordu ve yol haritasında "bu ders kilitli" diye okunuyordu.
                <svg {...common}>
                    <path d="M3 4.5H5.6L7.7 15.2H17.9L20 7.6H6.3" stroke="#0F766E" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.6 10.6H18.4L17.6 13.6H9.2Z" fill="#0F766E" />
                    <circle cx="9.3" cy="19.2" r="1.8" fill="#0F766E" />
                    <circle cx="16.4" cy="19.2" r="1.8" fill="#0F766E" />
                </svg>
            )

        case '/sprint':
            return (
                <svg {...common}>
                    <path d="M18.5 10.5A6.8 6.8 0 1 0 17.2 16.2" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
                    <path d="M16 7.5L19 10.8L15.2 11.8" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )

        case '/portfolio':
            return (
                <svg {...common}>
                    <rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="#0F766E" />
                    <circle cx="9" cy="11" r="2.1" fill="#FFFFFF" />
                    <path d="M6.2 16.2C6.8 14.7 7.8 14 9 14C10.2 14 11.2 14.7 11.8 16.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M13.8 10H17.5M13.8 13.5H16.8" stroke="#CCFBF1" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
            )

        case '/qa-mentor':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9.2" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.9" />
                    <polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" fill="#2563EB" />
                </svg>
            )

        case '/leaderboard':
            return (
                <svg {...common}>
                    <path d="M7.5 4.5H16.5V9.5C16.5 12 14.5 14 12 14C9.5 14 7.5 12 7.5 9.5V4.5Z" fill="#F59E0B" />
                    <path d="M7.5 6.5H4.8C4.8 9 5.9 10.3 7.8 10.6M16.5 6.5H19.2C19.2 9 18.1 10.3 16.2 10.6" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M12 14V17.2M8.5 19.5H15.5" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
                </svg>
            )

        case '/test-frameworks':
            return (
                <svg {...common}>
                    <rect x="4" y="11" width="4" height="8.5" rx="1.2" fill="#2563EB" />
                    <rect x="10" y="6.5" width="4" height="13" rx="1.2" fill="#0F766E" />
                    <rect x="16" y="9" width="4" height="10.5" rx="1.2" fill="#7C3AED" />
                </svg>
            )

        case '/basit-backend':
            return (
                <svg {...common}>
                    <ellipse cx="12" cy="6" rx="7" ry="2.6" fill="#336791" />
                    <path d="M5 6V17.5C5 19 8.1 20.1 12 20.1C15.9 20.1 19 19 19 17.5V6" stroke="#336791" strokeWidth="1.9" />
                    <path d="M5 11.8C5 13.3 8.1 14.4 12 14.4C15.9 14.4 19 13.3 19 11.8" stroke="#336791" strokeWidth="1.6" />
                </svg>
            )

        default:
            return null
    }
}
