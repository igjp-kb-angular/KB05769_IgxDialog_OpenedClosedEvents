# [Ignite UI for Angular 11.1 新機能] IgxDialog にイベント (onOpened/onClosed) が追加されました

IgxDialog が開いた後と閉じた後のイベントを、ブラウザーのコンソールに出力するサンプルです。
IgxDialog には、ダイアログが開いた後に発生するイベントと、閉じた後に発生するイベントがあります。
このサンプルでは、それぞれのイベントのハンドラーで、メッセージをコンソールに出力しています。最新版では、イベント名は `opened` と `closed` です。

詳しい解説は、KB 記事「[[Ignite UI for Angular 11.1 新機能] IgxDialog にイベント (onOpened/onClosed) が追加されました](https://kb.jp.infragistics.com/?p=5769)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-dialog` の `opened`、`closed` イベントにハンドラーを指定しています。ボタンを押すと、ダイアログが開きます。
- [src/app/home/home.ts](src/app/home/home.ts): 各ハンドラーで、`console.log` を使ってメッセージを出力しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。ブラウザーの開発者ツールでコンソールを開き、ダイアログを開閉すると、メッセージが出力されます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
