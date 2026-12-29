import { ImageResponse } from 'next/og'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
    const lens = { width: 25, height: 21, border: '5px solid #2340ff', borderRadius: '6px 6px 12px 12px', background: '#fff' }
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#d3e24b', borderRadius: 14 }}>
                <div style={lens} />
                <div style={{ width: 5, height: 5, background: '#2340ff' }} />
                <div style={lens} />
            </div>
        ),
        size
    )
}
