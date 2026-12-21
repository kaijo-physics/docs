# 第1回 開発環境を用意しよう

この記事ではGit,エディタの用意など環境構築を行います

## 1.Gitをインストールする

まずはGitをインストールしましょう

### Windowsの場合

まずは[Git for Windows](https://gitforwindows.org/)を開いてDownloadボタンを押します

インストーラを実行してこだわりがなければそのまま進みます

**Adjusting your PATH environment**は「Git from the command line and also from 3rd-party software」を選択します

そのまま進むとインストールされるはずです

### Macの場合

MacにはGitがデフォルトでインストールされています

`git --version`でバージョンを確認できます

実行すると`git version 2.xx.x`のように表示されるはずです

## 2.初期設定をする

[GitHub](https://github.com/signup)にアクセスしてアカウントを作成します

そして、Gitにユーザー名とメールアドレスを設定します

これはコミット時に誰が操作を行なったかを記録に残すためです

```
git config --global user.name "Your Name"
git config --global user.email you@example.com

git config --global user.name
git config --global user.email
```

`"Your Name"` `you@example.com`の部分を自分の名前(GitHubの表示名)/メールアドレスにしてください

**""の有無に気をつけてください**

実行すると自分が設定した名前とメールアドレスが表示されるはずです

## 3.エディタをいれる

ここではVSCode(Visual Studio Code)を使います

### Windowsの場合

[VSCodeダウンロードページ](https://code.visualstudio.com/download)にアクセスして`Download for Windows`をクリック

ダウンロードしたファイルを開く

「次へ」を押していく

### Macの場合

[VSCodeダウンロードページ](https://code.visualstudio.com/download)にアクセスして`Download for macOS`をクリック

ダウンロードしたzipファイルを展開する

### 拡張機能を入れる

**ここからは任意です**

まずは日本語化しましょう

VSCodeを開いて左側の四角が並んだアイコンをクリック

`Japanese Language Pack`と入力して検索

`Japanese Language Pack for Visual Studio Code`をインストールしてVSCodeを再起動すると日本語になります

次に便利なものを入れます

- Git History
- GitHub Actions
- GitHub Pull Requests
- GitHub Repositories
- Path Autocomplete
- Prettier

同じように検索してインストールしましょう

## 4.まとめ

今回はGitを使い始める前の準備をしました

- Gitをインストールする
- `git --version`で動作確認
- `git config`で名前とメールアドレスを設定する

次回からはいよいよGitを使います

[次(第2回 始めてのCommit)を読む](./02-first-commit.md)
