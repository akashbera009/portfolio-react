import Code from '../Code';
import { Editor, Output, TitleBar } from '../Window';

const SLIDER = `// Drag to choose how many
export function BrickQuantity() {
  const count = useSharedValue(50)

  const drag = Gesture.Pan()
    .onUpdate((e) => {
      count.value = toStep(e.x, 50)
    })

  return (
    <GestureDetector gesture={drag}>
      <Wall bricks={count} />
      <Slider value={count} />
    </GestureDetector>
  )
}`;

const SWIFT = `// iOS, Swift
@objc func start(_ resolve: Resolve,
                 rejecter reject: Reject) {
  guard isSupported else {
    return reject("UNSUPPORTED")
  }
  resolve(true)
}`;

const KOTLIN = `// Android, Kotlin
@ReactMethod
fun start(promise: Promise) {
  if (!isSupported) {
    return promise.reject("UNSUPPORTED")
  }
  promise.resolve(true)
}`;

export const TotalGharApp = () => (
  <Editor
    files={['app', ' Home.tsx', ' Cart.tsx', ' BrickQuantity.tsx', ' Checkout.tsx', 'ios', 'android']}
    open="BrickQuantity.tsx"
    code={SLIDER}
  />
);

export const WanderobeUpgrade = () => (
  <div className="editor">
    <TitleBar title="package.json" />
    <div className="editor-files">
      <div>app</div>
      <div>android</div>
      <div>ios</div>
      <div className="nested">Podfile</div>
      <div className="open">package.json</div>
      <div>tsconfig.json</div>
    </div>
    <div className="editor-main">
      <pre className="code">
        <div>{'{'}</div>
        <div>{'  '}<span className="code-string">&quot;dependencies&quot;</span>{': {'}</div>
        <div className="diff-old">{'-   "react-native": "0.77"'}</div>
        <div className="diff-new">{'+   "react-native": "0.88"'}</div>
        <div>{'  }'}</div>
        <div>{'}'}</div>
      </pre>
      <Output
        rows={[
          ['done', '1  dependencies', 'ok'],
          ['done', '2  TypeScript errors', 'ok'],
          ['done', '3  Android build', 'ok'],
          ['done', '4  iOS linking and pods', 'ok'],
          ['done', '5  iOS launch crash fixed', 'ok'],
        ]}
      />
    </div>
  </div>
);

export const NativeModules = () => (
  <div className="editor editor-split">
    <TitleBar title="DeviceModule.swift  |  DeviceModule.kt" />
    <Code>{SWIFT}</Code>
    <Code>{KOTLIN}</Code>
  </div>
);
