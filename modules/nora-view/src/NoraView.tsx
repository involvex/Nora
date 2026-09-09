import { requireNativeView } from 'expo'
import * as React from 'react'
import { View } from 'react-native'
import { cssInterop } from 'nativewind'

import { NoraViewProps } from './NoraView.types'

let NativeView: React.ComponentType<NoraViewProps>

try {
  NativeView = requireNativeView<NoraViewProps>('NoraView')
  cssInterop(NativeView, {
    className: 'style',
  })
} catch {
  if (__DEV__) {
    console.warn('[nora] NoraView native view unavailable. Using fallback.')
  }
  NativeView = (props) => <View style={{ flex: 1, backgroundColor: '#1f1f1f' }} />
}

export default function NoraView(props: NoraViewProps) {
  return <NativeView {...props} />
}
