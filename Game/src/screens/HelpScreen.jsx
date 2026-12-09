import { useGameStore } from '../stores/gameStore'

export default function HelpScreen() {
  const navigateTo = useGameStore(s => s.navigateTo)

  return (
    <div className="help-screen">
      <div className="help-screen__header">
        <h2>ヘルプ</h2>
        <button className="btn btn--secondary btn--small" onClick={() => navigateTo('title')}>戻る</button>
      </div>

      <div className="help-screen__content">
        <div className="help-screen__section">
          <h3>遊び方</h3>
          <p>画面をクリックまたはタップしてストーリーを進めます。</p>
          <p>選択肢が表示されたら、好きな選択肢を選んでください。選択によってストーリーが変わります。</p>
        </div>
        <div className="help-screen__section">
          <h3>セーブ・ロード</h3>
          <p>ゲーム画面下部の「セーブ」ボタンで進行を保存できます。</p>
          <p>「ロード」ボタンで保存した場所から再開できます。</p>
        </div>
        <div className="help-screen__section">
          <h3>その他</h3>
          <p>（今後追記予定）</p>
        </div>
      </div>
    </div>
  )
}
