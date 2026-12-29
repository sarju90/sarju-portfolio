import { ImageResponse } from 'next/og'
import { Frame, lensPath } from '@/components/glasses'
import { personalInfo } from '@/data/portfolio-data'

export const runtime = 'edge'
export const alt = 'Sarju Dharsandiya Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#d3e24b', color: '#2a1610', padding: 60 }}>
                <svg width="820" height="300" viewBox="0 0 600 220">
                    <path d={lensPath(false)} fill="#fff" />
                    <path d={lensPath(true)} fill="#fff" />
                    {Frame({})}
                </svg>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 92, letterSpacing: -3, lineHeight: 1 }}>{personalInfo.name}</div>
                    <div style={{ fontSize: 34, marginTop: 20 }}>{personalInfo.title}</div>
                </div>
            </div>
        ),
        size
    )
}
