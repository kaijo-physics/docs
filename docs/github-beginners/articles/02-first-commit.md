# 第2回 始めてのCommit

この記事ではファイルをGitにcommitする方法を紹介します

## 1.リポジトリとは(復習)

リポジトリ(Repository)は**ファイルやフォルダ、変更履歴をまとめて管理する場所**です

GitHubではリポジトリをインターネット上に公開したり、複数人で共有したりできます

今回操作するリポジトリは[ここ](https://github.com/kaijo-physics/github-beginners)にあります

開いてみると以下のようになっています

```
github-beginners/
├── .github/
│   └── workflows/
│       └── progress.yml
├── articles/
│   └── README.md
├── progress/
│   ├── README.md
│   └── status.json
├── scripts/
│   └── update_progress.py
├── .gitignore
├── LICENSE
└── README.md
```

色々ありますが今回扱うのはこれだけです

```
github-beginners/
├── articles/
│   └── README.md
├── progress/
│   └── README.md
└── README.md
```

## 2.Forkとは

Fork(フォーク)とは他の人が公開している**リポジトリを自分のGitHubアカウントにコピー**することです

Forkしたリポジトリは自分の管理下にあるので自由に編集することができます

#### ForkとCloneの違い

少し似ていますが役割が異なります

| 用語  | 意味                                   |
| ----- | -------------------------------------- |
| Fork  | リポジトリから自分用のリポジトリを作る |
| Clone | リポジトリを自分のパソコンにコピーする |

## 3.Forkする

1. [練習用リポジトリ](https://github.com/kaijo-physics/github-beginners)を開きます
2. 右上のForkを押します
3. 「Create fork」をクリックします

これで自分のGitHubアカウントにリポジトリが作成されます

以下を確認してください

- リポジトリの所有者が自分のGitHubアカウントになっている

これで自分用の練習環境ができました

先程確認したのと同じファイルがあるはずです

## 4.Commitする

今回は`articles`フォルダに記事を追加してみましょう

1. `articles`を開く
2. 右上のAdd file → Create new file
3. 適当なファイル名と内容を入力する

ファイルを作成できたら、それをGitHubに保存します

この操作が**Commit**です

「Commit changes」をクリックします

そうすると入力画面が表示されます

- `Commit message`には変更内容を記載します
  適当に`Add my article`と入力しておきましょう(なんでもいいです)
- `Extended description`は追加の説明があるときに書きます
- その下のボタンはそのままでいいです

入力したら「Commit changes」を押して確定します

これでCommitが完了です

`progress/README.md`を見ると初めてのCommitがクリアになっていると思います

Commitを繰り返すことで変更の履歴を残せます

Commit messageを分かりやすく書いておくと、後から履歴を確認するときにも便利です

## 5.まとめ

今回はGitHub上でリポジトリをForkし、ファイルを追加・編集してCommitする操作を学びました

1. Fork：他の人のリポジトリを自分のアカウントにコピーする
2. Repository：ファイルや変更履歴を管理する場所
3. Commit：変更内容を履歴として記録する
4. Commit message：変更内容を説明するメッセージ

次回はコマンドラインでCommitを行う方法を紹介します

[次(第3回 コマンドラインで操作してみよう)を読む](./03-cli.md)
