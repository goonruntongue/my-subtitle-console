# MY SUBTITLE CONSOLE

Web版: https://flashmelody.sakura.ne.jp/my-subtitle-console/app/  
配布サイト: https://flashmelody.sakura.ne.jp/my-subtitle-console/

YouTubeのURL・埋め込みコード、または端末内の動画を選び、字幕を編集します。字幕のバックアップは編集画面の設定からJSONに保存できます。ローカル動画の字幕焼き込みはWebM形式で、実時間で書き出します。YouTube動画の書き出しには対応していません。

動画の再生や書き出しはブラウザーや動画コーデックに依存します。MKVを含め、再生できない動画はH.264/AACのMP4またはWebMに変換してください。YouTube以外の動画共有サイトには現在対応していません。

サービスワーカーは使わず、公開先ではキャッシュを保存しない設定にしています。ホーム画面追加の方法やインストール可能かどうかは端末・ブラウザーによって異なります。

Windows版は署名されていないため、Windowsの警告が表示される場合があります。開発にはNode.jsが必要です。npm installの後、npm startで実行、npm run distでWindows用EXEを生成できます。
