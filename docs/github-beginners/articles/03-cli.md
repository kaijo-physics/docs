# 第3回 コマンドラインで操作してみよう

この記事ではコマンドラインからGit/GitHubを操作する方法を紹介します

## 1.Cloneとは

Clone(クローン)とは、GitHub上のリポジトリを自分のパソコンにコピーする操作です

```
元のリポジトリ
       ↓ Fork
自分のGitHubリポジトリ
       ↓ Clone
自分のパソコン
       ↓ Commit
ローカルの変更履歴
       ↓ Push
自分のGitHubリポジトリ
```

このような流れになってます

## 2.Cloneする

今回はVSCodeを使って行います

1. **自分のGitHubアカウントにある練習用リポジトリ**を開く
2. リポジトリのURLをコピーする
3. VSCodeを開く
4. Ctrl/Command + Shift + Pでコマンドパレットを開く
5. Git: Cloneを選択する
6. コピーしたURL+.git(`https://github.com/アカウント名/github-beginners.git`のような形式)を入力する
7. フォルダの保存場所を決める
8. Cloneが完了したら「開く」を選択する

これで自分のパソコンにリポジトリがコピーされました

VSCodeのエクスプローラーにファイルが色々表示されているはずです

## 3.ターミナルで操作する

### 3-1.status

VSCodeでターミナルを開きます

「ターミナル」→「新しいターミナル」を選択して次のコマンドを実行します

```
git status
```

これは現在のリポジトリの状態を確認するコマンドです

変更がない場合は以下のようになります

```
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

現在のブランチは`main`,GitHubと同期していて未Commitの変更はないということを言ってます

`articles`にある前回作成した記事を編集してみましょう

編集して保存したあと、もう一度`git status`を実行してみましょう

```
On branch main
Changes not staged for commit:
  modified: (編集したファイル)
```

`modified`はファイルが変更されたことを意味します

この時点ではまだCommitはされていません

### 3-2.diff

```
git diff
```

これは変更前と変更後の差分を確認するコマンドです

追加した行は`+`、削除した行は`-`で表示されます

### 3-3.ステージ

Gitでは変更したファイルをすぐにCommitするわけではありません

まずCommitに含める変更を選択します

この操作を**ステージング**と呼びます

```
git add .
```

`.`は(root以下の)全てのファイルという意味です

これでファイルをステージできます

また`git status`で確認してみましょう

```
Changes to be committed:
  modified: (編集したファイル)
```

このようになるはずです

### 3-4.commit

次に変更内容をCommitします

```
git commit -m "Update my article"
```

`-m`の後ろはCommit messageを指定します

いつも通り`git status`で確認してみましょう

```
nothing to commit, working tree clean
```

このように表示されれば正常にコミットされてます

### 3-5.log

最後にCommit履歴を確認してみましょう

```
git log --oneline
```

このコマンドでCommitの履歴が表示されます

例えば以下の情報が表示されます

- Commit ID
- Commitした人
- Commitした日時
- Commit message

## 4.まとめ

今回はVS CodeとGitのコマンドを使って、GitHub上のリポジトリをCloneしファイルを編集してCommitする方法を学びました

1. Clone：GitHub上のリポジトリをパソコンにコピーする
2. Status：リポジトリの状態を確認する
3. Diff：変更内容を確認する
4. Add：Commitする変更を選択する
5. Commit：変更を履歴として記録する
6. Log：Commit履歴を確認する

次回はCommitした変更を確認する方法や、変更履歴を調べる方法を紹介します

[次(第4回 変更履歴を確認しよう)を読む](./04-change-history.md)
