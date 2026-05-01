const SETS_PER_LEVEL = 20;
const QUESTIONS_PER_SET = 20;
const STORAGE_KEY = "wordOrderTrainerMistakesV2";

const levelNames = {
  beginner: "初級",
  intermediate: "中級",
  advanced: "上級"
};

const grammarBanks = {
  beginner: [
    {
      grammar: "be動詞 肯定文",
      pattern: "S + be + C",
      explanation: "be動詞の文は「主語 + be動詞 + 説明する語」の順です。",
      examples: [
        ["私は中学生です。", ["I", "am", "a", "junior", "high", "school", "student", "."]],
        ["彼は私の友だちです。", ["He", "is", "my", "friend", "."]],
        ["私たちは忙しいです。", ["We", "are", "busy", "."]],
        ["この本はおもしろいです。", ["This", "book", "is", "interesting", "."]]
      ]
    },
    {
      grammar: "be動詞 疑問文",
      pattern: "Be + S + C?",
      explanation: "be動詞の疑問文は、be動詞を主語の前に出します。",
      examples: [
        ["あなたは疲れていますか。", ["Are", "you", "tired", "?"]],
        ["彼女はあなたの先生ですか。", ["Is", "she", "your", "teacher", "?"]],
        ["彼らは家にいますか。", ["Are", "they", "at", "home", "?"]],
        ["これはあなたのペンですか。", ["Is", "this", "your", "pen", "?"]]
      ]
    },
    {
      grammar: "be動詞 否定文",
      pattern: "S + be + not",
      explanation: "be動詞の否定文は、be動詞のすぐ後ろに not を置きます。",
      examples: [
        ["私は眠くありません。", ["I", "am", "not", "sleepy", "."]],
        ["彼はサッカー選手ではありません。", ["He", "is", "not", "a", "soccer", "player", "."]],
        ["彼らは図書館にいません。", ["They", "are", "not", "in", "the", "library", "."]],
        ["このバッグは重くありません。", ["This", "bag", "is", "not", "heavy", "."]]
      ]
    },
    {
      grammar: "一般動詞 現在",
      pattern: "S + V + O",
      explanation: "一般動詞の文は、主語の後ろに動詞を置きます。目的語や場所・時はその後ろです。",
      examples: [
        ["私は毎日英語を勉強します。", ["I", "study", "English", "every", "day", "."]],
        ["あなたは朝食を食べます。", ["You", "eat", "breakfast", "."]],
        ["私たちは放課後にテニスをします。", ["We", "play", "tennis", "after", "school", "."]],
        ["彼らは音楽が好きです。", ["They", "like", "music", "."]]
      ]
    },
    {
      grammar: "三単現",
      pattern: "He/She/It + Vs",
      explanation: "主語が he, she, it や単数の人・ものなら、現在形の動詞に s/es を付けます。",
      examples: [
        ["彼女は日曜日にピアノを弾きます。", ["She", "plays", "the", "piano", "on", "Sundays", "."]],
        ["私の兄は毎朝走ります。", ["My", "brother", "runs", "every", "morning", "."]],
        ["そのバスは8時に出発します。", ["The", "bus", "leaves", "at", "eight", "."]],
        ["彼はたくさんの本を持っています。", ["He", "has", "many", "books", "."]]
      ]
    },
    {
      grammar: "一般動詞 疑問文",
      pattern: "Do/Does + S + V?",
      explanation: "一般動詞の疑問文は Do/Does を文頭に置きます。Does の後ろの動詞は原形です。",
      examples: [
        ["あなたは英語を話しますか。", ["Do", "you", "speak", "English", "?"]],
        ["彼は野球が好きですか。", ["Does", "he", "like", "baseball", "?"]],
        ["彼らは学校へ歩いて行きますか。", ["Do", "they", "walk", "to", "school", "?"]],
        ["あなたのお母さんは料理をしますか。", ["Does", "your", "mother", "cook", "dinner", "?"]]
      ]
    },
    {
      grammar: "一般動詞 否定文",
      pattern: "S + do/does not + V",
      explanation: "一般動詞の否定文は do not / does not の後ろに動詞の原形を置きます。",
      examples: [
        ["私はコーヒーを飲みません。", ["I", "do", "not", "drink", "coffee", "."]],
        ["彼女は魚が好きではありません。", ["She", "does", "not", "like", "fish", "."]],
        ["私たちは日曜日に学校へ行きません。", ["We", "do", "not", "go", "to", "school", "on", "Sundays", "."]],
        ["彼は車を持っていません。", ["He", "does", "not", "have", "a", "car", "."]]
      ]
    },
    {
      grammar: "疑問詞",
      pattern: "Wh + do/be + S?",
      explanation: "疑問詞は文の最初に置きます。その後ろは疑問文の語順にします。",
      examples: [
        ["あなたはどこに住んでいますか。", ["Where", "do", "you", "live", "?"]],
        ["これは何ですか。", ["What", "is", "this", "?"]],
        ["彼女はいつ英語を勉強しますか。", ["When", "does", "she", "study", "English", "?"]],
        ["あなたはなぜ幸せなのですか。", ["Why", "are", "you", "happy", "?"]]
      ]
    },
    {
      grammar: "命令文",
      pattern: "V + ...",
      explanation: "命令文は主語 you を言わず、動詞の原形から始めます。否定は Don't で始めます。",
      examples: [
        ["ドアを開けなさい。", ["Open", "the", "door", "."]],
        ["ここで走ってはいけません。", ["Do", "not", "run", "here", "."]],
        ["この本を読みなさい。", ["Read", "this", "book", "."]],
        ["私の話を聞いてください。", ["Please", "listen", "to", "me", "."]]
      ]
    },
    {
      grammar: "There is / are",
      pattern: "There + be + 名詞",
      explanation: "「あります・います」は There is/are で始めます。単数は is、複数は are です。",
      examples: [
        ["机の上に一冊の本があります。", ["There", "is", "a", "book", "on", "the", "desk", "."]],
        ["公園に三人の男の子がいます。", ["There", "are", "three", "boys", "in", "the", "park", "."]],
        ["部屋にはテレビがありません。", ["There", "is", "not", "a", "TV", "in", "the", "room", "."]],
        ["あなたの町には図書館がありますか。", ["Is", "there", "a", "library", "in", "your", "town", "?"]]
      ]
    },
    {
      grammar: "can",
      pattern: "S + can + V",
      explanation: "can の後ろは必ず動詞の原形です。疑問文では can を主語の前に出します。",
      examples: [
        ["私は速く泳ぐことができます。", ["I", "can", "swim", "fast", "."]],
        ["彼女はギターを弾くことができますか。", ["Can", "she", "play", "the", "guitar", "?"]],
        ["彼らは日本語を読むことができません。", ["They", "cannot", "read", "Japanese", "."]],
        ["あなたは私を手伝うことができます。", ["You", "can", "help", "me", "."]]
      ]
    },
    {
      grammar: "前置詞句",
      pattern: "場所・時の表現",
      explanation: "場所や時を表す語句は、文の後ろに置かれることが多いです。",
      examples: [
        ["私の猫はイスの下にいます。", ["My", "cat", "is", "under", "the", "chair", "."]],
        ["私たちは昼食後にサッカーをします。", ["We", "play", "soccer", "after", "lunch", "."]],
        ["彼は7時に起きます。", ["He", "gets", "up", "at", "seven", "."]],
        ["彼女は学校の近くに住んでいます。", ["She", "lives", "near", "school", "."]]
      ]
    }
  ],
  intermediate: [
    {
      grammar: "過去形 be動詞",
      pattern: "S + was/were",
      explanation: "過去の be動詞は、I/he/she/it なら was、you/we/they なら were を使います。",
      examples: [
        ["私は昨日忙しかったです。", ["I", "was", "busy", "yesterday", "."]],
        ["彼らは先週京都にいました。", ["They", "were", "in", "Kyoto", "last", "week", "."]],
        ["あなたはその時幸せでしたか。", ["Were", "you", "happy", "then", "?"]],
        ["彼女は昨日学校にいませんでした。", ["She", "was", "not", "at", "school", "yesterday", "."]]
      ]
    },
    {
      grammar: "過去形 一般動詞",
      pattern: "S + Ved",
      explanation: "過去の出来事は過去形で表します。疑問文・否定文では did の後ろを原形にします。",
      examples: [
        ["私は昨夜テレビを見ました。", ["I", "watched", "TV", "last", "night", "."]],
        ["彼は昨日サッカーをしました。", ["He", "played", "soccer", "yesterday", "."]],
        ["あなたはその本を読みましたか。", ["Did", "you", "read", "the", "book", "?"]],
        ["彼女は朝食を食べませんでした。", ["She", "did", "not", "eat", "breakfast", "."]]
      ]
    },
    {
      grammar: "進行形",
      pattern: "S + be + Ving",
      explanation: "進行形は「be動詞 + 動詞のing形」です。今していることやその時していたことを表します。",
      examples: [
        ["私は今、英語を勉強しています。", ["I", "am", "studying", "English", "now", "."]],
        ["彼らは公園で走っています。", ["They", "are", "running", "in", "the", "park", "."]],
        ["彼はその時、本を読んでいました。", ["He", "was", "reading", "a", "book", "then", "."]],
        ["あなたは何をしているところですか。", ["What", "are", "you", "doing", "?"]]
      ]
    },
    {
      grammar: "未来 will",
      pattern: "S + will + V",
      explanation: "will の後ろは動詞の原形です。疑問文では will を主語の前に出します。",
      examples: [
        ["私は明日あなたに電話します。", ["I", "will", "call", "you", "tomorrow", "."]],
        ["彼女は来年カナダを訪れるでしょう。", ["She", "will", "visit", "Canada", "next", "year", "."]],
        ["あなたは今夜勉強しますか。", ["Will", "you", "study", "tonight", "?"]],
        ["私たちはその試合に勝たないでしょう。", ["We", "will", "not", "win", "the", "game", "."]]
      ]
    },
    {
      grammar: "be going to",
      pattern: "S + be going to + V",
      explanation: "予定は be going to + 動詞の原形で表せます。be動詞は主語に合わせます。",
      examples: [
        ["私は今週末、祖母を訪ねる予定です。", ["I", "am", "going", "to", "visit", "my", "grandmother", "this", "weekend", "."]],
        ["彼らは新しい歌を歌う予定です。", ["They", "are", "going", "to", "sing", "a", "new", "song", "."]],
        ["彼は医者になるつもりです。", ["He", "is", "going", "to", "be", "a", "doctor", "."]],
        ["あなたは昼食を作る予定ですか。", ["Are", "you", "going", "to", "make", "lunch", "?"]]
      ]
    },
    {
      grammar: "助動詞 must / should",
      pattern: "S + modal + V",
      explanation: "助動詞 must, should の後ろは動詞の原形です。語順は can と同じです。",
      examples: [
        ["あなたは早く寝なければなりません。", ["You", "must", "go", "to", "bed", "early", "."]],
        ["私たちはこの部屋を掃除すべきです。", ["We", "should", "clean", "this", "room", "."]],
        ["彼はここで泳いではいけません。", ["He", "must", "not", "swim", "here", "."]],
        ["私は何をすべきですか。", ["What", "should", "I", "do", "?"]]
      ]
    },
    {
      grammar: "不定詞 名詞的用法",
      pattern: "to + V",
      explanation: "to + 動詞の原形で「〜すること」を表せます。want to は「〜したい」です。",
      examples: [
        ["私は英語を学びたいです。", ["I", "want", "to", "learn", "English", "."]],
        ["彼女はピアノを弾くことが好きです。", ["She", "likes", "to", "play", "the", "piano", "."]],
        ["私の夢は医者になることです。", ["My", "dream", "is", "to", "be", "a", "doctor", "."]],
        ["あなたに会えてうれしいです。", ["I", "am", "happy", "to", "see", "you", "."]]
      ]
    },
    {
      grammar: "不定詞 副詞・形容詞的用法",
      pattern: "目的・修飾",
      explanation: "to + 動詞の原形は「〜するために」や、名詞を後ろから説明する働きもします。",
      examples: [
        ["私は本を買うために店へ行きました。", ["I", "went", "to", "the", "store", "to", "buy", "a", "book", "."]],
        ["彼女は読むための本を持っています。", ["She", "has", "a", "book", "to", "read", "."]],
        ["私たちはサッカーをするために公園へ行きます。", ["We", "go", "to", "the", "park", "to", "play", "soccer", "."]],
        ["私は何か飲むものがほしいです。", ["I", "want", "something", "to", "drink", "."]]
      ]
    },
    {
      grammar: "動名詞",
      pattern: "Ving as noun",
      explanation: "動詞のing形は「〜すること」という名詞の働きをします。",
      examples: [
        ["私は本を読むことが好きです。", ["I", "like", "reading", "books", "."]],
        ["朝走ることは楽しいです。", ["Running", "in", "the", "morning", "is", "fun", "."]],
        ["彼は夕食を作り終えました。", ["He", "finished", "cooking", "dinner", "."]],
        ["英語を話すことは簡単ではありません。", ["Speaking", "English", "is", "not", "easy", "."]]
      ]
    },
    {
      grammar: "比較",
      pattern: "比較級・最上級",
      explanation: "比較級は than とよく使います。最上級は the を前に置くことが多いです。",
      examples: [
        ["この犬はあの犬より大きいです。", ["This", "dog", "is", "bigger", "than", "that", "one", "."]],
        ["英語は数学よりおもしろいです。", ["English", "is", "more", "interesting", "than", "math", "."]],
        ["彼女は私たちのクラスで一番背が高いです。", ["She", "is", "the", "tallest", "in", "our", "class", "."]],
        ["この本は三冊の中で一番よいです。", ["This", "book", "is", "the", "best", "of", "the", "three", "."]]
      ]
    },
    {
      grammar: "接続詞",
      pattern: "because/when/if",
      explanation: "接続詞は文と文をつなぎます。because は理由、when は時、if は条件を表します。",
      examples: [
        ["私は疲れていたので早く寝ました。", ["I", "went", "to", "bed", "early", "because", "I", "was", "tired", "."]],
        ["雨が降ったら、私は家にいます。", ["If", "it", "rains", ",", "I", "will", "stay", "home", "."]],
        ["彼が帰宅したとき、私は夕食を作っていました。", ["When", "he", "came", "home", ",", "I", "was", "cooking", "dinner", "."]],
        ["彼女は忙しかったけれど、私を手伝ってくれました。", ["She", "helped", "me", "though", "she", "was", "busy", "."]]
      ]
    },
    {
      grammar: "第4文型",
      pattern: "S + V + 人 + 物",
      explanation: "give/show/tell などは「人 + 物」の順で目的語を2つ置けます。",
      examples: [
        ["彼は私に本をくれました。", ["He", "gave", "me", "a", "book", "."]],
        ["私は彼女に写真を見せました。", ["I", "showed", "her", "a", "picture", "."]],
        ["母は私たちに物語を話してくれました。", ["My", "mother", "told", "us", "a", "story", "."]],
        ["先生は私たちに英語を教えます。", ["Our", "teacher", "teaches", "us", "English", "."]]
      ]
    }
  ],
  advanced: [
    {
      grammar: "現在完了 経験",
      pattern: "S + have/has + p.p.",
      explanation: "現在完了は have/has + 過去分詞です。経験は ever/never などとよく使います。",
      examples: [
        ["私は一度京都を訪れたことがあります。", ["I", "have", "visited", "Kyoto", "once", "."]],
        ["あなたは今までに富士山を見たことがありますか。", ["Have", "you", "ever", "seen", "Mt.", "Fuji", "?"]],
        ["彼女は一度も寿司を食べたことがありません。", ["She", "has", "never", "eaten", "sushi", "."]],
        ["彼らはその映画を以前に見たことがあります。", ["They", "have", "seen", "the", "movie", "before", "."]]
      ]
    },
    {
      grammar: "現在完了 継続・完了",
      pattern: "have/has + p.p.",
      explanation: "継続は for/since、完了は already/just/yet などとよく使います。",
      examples: [
        ["私は三年間英語を勉強しています。", ["I", "have", "studied", "English", "for", "three", "years", "."]],
        ["彼は2019年から東京に住んでいます。", ["He", "has", "lived", "in", "Tokyo", "since", "2019", "."]],
        ["私はもう宿題を終えました。", ["I", "have", "already", "finished", "my", "homework", "."]],
        ["あなたはもう昼食を食べましたか。", ["Have", "you", "eaten", "lunch", "yet", "?"]]
      ]
    },
    {
      grammar: "受け身",
      pattern: "S + be + p.p.",
      explanation: "受け身は be動詞 + 過去分詞です。by は「〜によって」を表します。",
      examples: [
        ["この歌は多くの人に愛されています。", ["This", "song", "is", "loved", "by", "many", "people", "."]],
        ["その寺は百年前に建てられました。", ["The", "temple", "was", "built", "one", "hundred", "years", "ago", "."]],
        ["英語は世界中で話されています。", ["English", "is", "spoken", "around", "the", "world", "."]],
        ["その窓は彼によって壊されました。", ["The", "window", "was", "broken", "by", "him", "."]]
      ]
    },
    {
      grammar: "関係代名詞 主格",
      pattern: "名詞 + who/that/which + V",
      explanation: "関係代名詞は前の名詞を後ろから説明します。人には who、ものには which/that を使います。",
      examples: [
        ["私は英語を話す女の子を知っています。", ["I", "know", "a", "girl", "who", "speaks", "English", "."]],
        ["これは日本で作られた車です。", ["This", "is", "a", "car", "which", "was", "made", "in", "Japan", "."]],
        ["ピアノを弾いている少年は私の弟です。", ["The", "boy", "who", "is", "playing", "the", "piano", "is", "my", "brother", "."]],
        ["机の上にある本は私のものです。", ["The", "book", "that", "is", "on", "the", "desk", "is", "mine", "."]]
      ]
    },
    {
      grammar: "関係代名詞 目的格",
      pattern: "名詞 + S + V",
      explanation: "目的格の関係代名詞は省略されることがあります。名詞を後ろの文で説明します。",
      examples: [
        ["これは私が昨日買った本です。", ["This", "is", "the", "book", "I", "bought", "yesterday", "."]],
        ["あなたが会った少年は私の友だちです。", ["The", "boy", "you", "met", "is", "my", "friend", "."]],
        ["彼女が作ったケーキはおいしかったです。", ["The", "cake", "she", "made", "was", "delicious", "."]],
        ["私が一番好きな歌はこれです。", ["This", "is", "the", "song", "I", "like", "the", "best", "."]]
      ]
    },
    {
      grammar: "分詞の後置修飾",
      pattern: "名詞 + Ving/p.p.",
      explanation: "現在分詞や過去分詞は、名詞を後ろから説明できます。",
      examples: [
        ["ベンチに座っている男の人は私の父です。", ["The", "man", "sitting", "on", "the", "bench", "is", "my", "father", "."]],
        ["英語で書かれた手紙は難しかったです。", ["The", "letter", "written", "in", "English", "was", "difficult", "."]],
        ["公園で走っている犬を見てください。", ["Look", "at", "the", "dog", "running", "in", "the", "park", "."]],
        ["彼女によって撮られた写真は美しいです。", ["The", "picture", "taken", "by", "her", "is", "beautiful", "."]]
      ]
    },
    {
      grammar: "間接疑問",
      pattern: "疑問詞 + S + V",
      explanation: "間接疑問では、疑問詞の後ろをふつうの文の語順にします。",
      examples: [
        ["私は彼がどこに住んでいるか知っています。", ["I", "know", "where", "he", "lives", "."]],
        ["あなたは彼女が何を欲しがっているか知っていますか。", ["Do", "you", "know", "what", "she", "wants", "?"]],
        ["私は彼がいつ来るかわかりません。", ["I", "do", "not", "know", "when", "he", "will", "come", "."]],
        ["彼女はその駅がどこにあるか尋ねました。", ["She", "asked", "where", "the", "station", "was", "."]]
      ]
    },
    {
      grammar: "too / enough",
      pattern: "too + 形容詞 / 形容詞 + enough",
      explanation: "too は「〜すぎる」、enough は「十分に〜」を表します。語順に注意します。",
      examples: [
        ["この箱は重すぎて運べません。", ["This", "box", "is", "too", "heavy", "to", "carry", "."]],
        ["彼はその質問に答えられるほど十分賢いです。", ["He", "is", "smart", "enough", "to", "answer", "the", "question", "."]],
        ["私は若すぎて車を運転できません。", ["I", "am", "too", "young", "to", "drive", "a", "car", "."]],
        ["この部屋は私たち全員が入れるほど十分広いです。", ["This", "room", "is", "large", "enough", "for", "all", "of", "us", "."]]
      ]
    },
    {
      grammar: "It is ... for 人 to",
      pattern: "It + be + 形容詞 + for + 人 + to V",
      explanation: "to不定詞の内容を後ろに置き、形式主語 It で文を始める形です。",
      examples: [
        ["私たちにとって英語を学ぶことは大切です。", ["It", "is", "important", "for", "us", "to", "learn", "English", "."]],
        ["彼にとって早起きすることは難しいです。", ["It", "is", "difficult", "for", "him", "to", "get", "up", "early", "."]],
        ["子どもたちが外で遊ぶことはよいことです。", ["It", "is", "good", "for", "children", "to", "play", "outside", "."]],
        ["私にとってこの本を読むことは簡単でした。", ["It", "was", "easy", "for", "me", "to", "read", "this", "book", "."]]
      ]
    },
    {
      grammar: "make / let / help",
      pattern: "V + 人 + 原形",
      explanation: "make, let, help は「人 + 動詞の原形」を続ける形で使われます。",
      examples: [
        ["その歌は私を幸せにします。", ["The", "song", "makes", "me", "happy", "."]],
        ["母は私に部屋を掃除させました。", ["My", "mother", "made", "me", "clean", "my", "room", "."]],
        ["先生は私たちに英語を話させました。", ["The", "teacher", "let", "us", "speak", "English", "."]],
        ["彼は私がその箱を運ぶのを手伝ってくれました。", ["He", "helped", "me", "carry", "the", "box", "."]]
      ]
    },
    {
      grammar: "so ... that",
      pattern: "so + 形容詞 + that",
      explanation: "so ... that は「とても〜なので…」という原因と結果を表します。",
      examples: [
        ["私はとても疲れていたので早く寝ました。", ["I", "was", "so", "tired", "that", "I", "went", "to", "bed", "early", "."]],
        ["その映画はとてもおもしろかったので私は二回見ました。", ["The", "movie", "was", "so", "interesting", "that", "I", "watched", "it", "twice", "."]],
        ["彼はとても速く走ったので誰も追いつけませんでした。", ["He", "ran", "so", "fast", "that", "no", "one", "could", "catch", "him", "."]],
        ["その問題はとても難しかったので私は答えられませんでした。", ["The", "question", "was", "so", "difficult", "that", "I", "could", "not", "answer", "it", "."]]
      ]
    },
    {
      grammar: "条件文",
      pattern: "If + S + V, S + will/can + V",
      explanation: "条件を表す if の中では、未来の内容でも現在形を使うことがあります。",
      examples: [
        ["もし明日晴れたら、私たちは公園へ行きます。", ["If", "it", "is", "sunny", "tomorrow", ",", "we", "will", "go", "to", "the", "park", "."]],
        ["もしあなたが忙しければ、私はあなたを手伝います。", ["If", "you", "are", "busy", ",", "I", "will", "help", "you", "."]],
        ["早く起きれば、あなたは電車に間に合います。", ["If", "you", "get", "up", "early", ",", "you", "can", "catch", "the", "train", "."]],
        ["雨が降っても、私たちは試合をします。", ["Even", "if", "it", "rains", ",", "we", "will", "play", "the", "game", "."]]
      ]
    }
  ]
};

const curriculum = buildCurriculum();

const state = {
  level: "beginner",
  setIndex: 0,
  mode: "set",
  questions: [],
  index: 0,
  score: 0,
  selected: [],
  remaining: [],
  checked: false,
  turnMistakes: []
};

const modeLabel = document.querySelector("#modeLabel");
const currentNumber = document.querySelector("#currentNumber");
const totalNumber = document.querySelector("#totalNumber");
const score = document.querySelector("#score");
const progressBar = document.querySelector("#progressBar");
const levelTag = document.querySelector("#levelTag");
const patternTag = document.querySelector("#patternTag");
const japanesePrompt = document.querySelector("#japanesePrompt");
const answerArea = document.querySelector("#answerArea");
const wordBank = document.querySelector("#wordBank");
const feedback = document.querySelector("#feedback");
const checkBtn = document.querySelector("#checkBtn");
const resetBtn = document.querySelector("#resetBtn");
const nextBtn = document.querySelector("#nextBtn");
const levelSelect = document.querySelector("#levelSelect");
const setSelect = document.querySelector("#setSelect");
const startSetBtn = document.querySelector("#startSetBtn");
const reviewMistakesBtn = document.querySelector("#reviewMistakesBtn");
const selectorPanel = document.querySelector(".selector-panel");
const questionPanel = document.querySelector(".question-panel");
const tipsSection = document.querySelector(".tips");
const resultTemplate = document.querySelector("#resultTemplate");

function buildCurriculum() {
  return Object.fromEntries(Object.keys(grammarBanks).map((level) => {
    const flat = grammarBanks[level].flatMap((unit) => unit.examples.map(([ja, answer], exampleIndex) => ({
      id: `${level}-${unit.grammar}-${exampleIndex}`,
      ja,
      answer,
      pattern: unit.pattern,
      level: levelNames[level],
      grammar: unit.grammar,
      explanation: `${unit.explanation} 正しい語順は「${normalize(answer)}」です。`,
      source: "British Council LearnEnglish / EF English Grammar Guide の中学英文法項目を参考"
    })));

    const sets = Array.from({ length: SETS_PER_LEVEL }, (_, setIndex) => {
      return Array.from({ length: QUESTIONS_PER_SET }, (_, questionIndex) => {
        const base = flat[(setIndex * 7 + questionIndex * 5 + questionIndex) % flat.length];
        return {
          ...base,
          id: `${level}-set${setIndex + 1}-q${questionIndex + 1}-${base.id}`,
          set: setIndex + 1
        };
      });
    });

    return [level, sets];
  }));
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalize(words) {
  return words.join(" ").replace(/\s+([.?!,])/g, "$1");
}

function loadMistakes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveMistake(question, userAnswer) {
  const mistakes = loadMistakes();
  const mistake = {
    ...question,
    savedAt: new Date().toISOString(),
    yours: normalize(userAnswer),
    correct: normalize(question.answer)
  };
  const filtered = mistakes.filter((item) => item.id !== question.id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([mistake, ...filtered].slice(0, 120)));
  updateReviewButton();
}

function removeMasteredMistake(questionId) {
  const mistakes = loadMistakes().filter((item) => item.id !== questionId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mistakes));
  updateReviewButton();
}

function populateSetSelect() {
  setSelect.replaceChildren();
  for (let i = 1; i <= SETS_PER_LEVEL; i += 1) {
    const option = document.createElement("option");
    option.value = String(i - 1);
    option.textContent = `セット${i}`;
    setSelect.appendChild(option);
  }
}

function updateReviewButton() {
  const count = loadMistakes().length;
  reviewMistakesBtn.textContent = `間違い復習 (${count})`;
  reviewMistakesBtn.disabled = count === 0;
}

function startSet() {
  state.level = levelSelect.value;
  state.setIndex = Number(setSelect.value);
  state.mode = "set";
  state.questions = curriculum[state.level][state.setIndex];
  resetTurn();
}

function startReview() {
  const mistakes = loadMistakes();
  if (mistakes.length === 0) {
    showFeedback(false, "復習する問題はまだありません。まずはセットに挑戦して、間違いをためていきましょう。");
    return;
  }
  state.mode = "review";
  state.questions = mistakes.slice(0, QUESTIONS_PER_SET);
  resetTurn();
}

function resetTurn() {
  state.index = 0;
  state.score = 0;
  state.turnMistakes = [];
  startQuestion();
}

function startQuestion() {
  const question = state.questions[state.index];
  state.selected = [];
  state.remaining = shuffle(question.answer.map((word, index) => ({ word, id: `${state.index}-${index}` })));
  state.checked = false;

  modeLabel.textContent = state.mode === "review"
    ? "間違い復習"
    : `${levelNames[state.level]} セット${state.setIndex + 1}`;
  currentNumber.textContent = String(state.index + 1);
  totalNumber.textContent = String(state.questions.length);
  score.textContent = String(state.score);
  progressBar.style.width = `${((state.index + 1) / state.questions.length) * 100}%`;
  levelTag.textContent = `${question.level}・${question.grammar}`;
  patternTag.textContent = question.pattern;
  japanesePrompt.textContent = question.ja;

  feedback.className = "feedback hidden";
  feedback.replaceChildren();
  checkBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");

  renderCards();
}

function renderCards() {
  answerArea.replaceChildren();
  wordBank.replaceChildren();

  state.selected.forEach((item) => {
    answerArea.appendChild(createCard(item, "answer"));
  });

  state.remaining.forEach((item) => {
    wordBank.appendChild(createCard(item, "bank"));
  });
}

function createCard(item, area) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "word-card";
  button.textContent = item.word;
  button.addEventListener("click", () => {
    if (state.checked) return;
    if (area === "bank") {
      moveItem(item.id, state.remaining, state.selected);
    } else {
      moveItem(item.id, state.selected, state.remaining);
    }
    renderCards();
  });
  return button;
}

function moveItem(id, from, to) {
  const index = from.findIndex((item) => item.id === id);
  if (index === -1) return;
  const [item] = from.splice(index, 1);
  to.push(item);
}

function checkAnswer() {
  const question = state.questions[state.index];
  if (state.selected.length !== question.answer.length) {
    showFeedback(false, "まだ使っていない単語があります。すべてのカードを解答欄に入れてから答え合わせしよう。");
    return;
  }

  state.checked = true;
  const userAnswer = state.selected.map((item) => item.word);
  const isCorrect = userAnswer.join("\u0001") === question.answer.join("\u0001");

  if (isCorrect) {
    state.score += 1;
    score.textContent = String(state.score);
    if (state.mode === "review") removeMasteredMistake(question.id);
    showFeedback(true, `正解です。${question.explanation}`);
  } else {
    const mistake = {
      ja: question.ja,
      yours: normalize(userAnswer),
      correct: normalize(question.answer),
      explanation: question.explanation
    };
    state.turnMistakes.push(mistake);
    saveMistake(question, userAnswer);
    showFeedback(false, `正しい答えは「${normalize(question.answer)}」です。${question.explanation}`);
  }

  checkBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
}

function showFeedback(isCorrect, message) {
  feedback.className = `feedback ${isCorrect ? "" : "incorrect"}`;
  feedback.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = isCorrect ? "よくできました" : "ここを確認";
  const text = document.createElement("p");
  text.textContent = message;
  const source = document.createElement("p");
  source.className = "source";
  source.textContent = `参考: ${state.questions[state.index].source}`;

  feedback.append(heading, text, source);
}

function nextQuestion() {
  if (state.index + 1 >= state.questions.length) {
    showResult();
    return;
  }

  state.index += 1;
  startQuestion();
}

function resetCurrent() {
  if (state.checked) return;
  const question = state.questions[state.index];
  state.selected = [];
  state.remaining = shuffle(question.answer.map((word, index) => ({ word, id: `${state.index}-${index}` })));
  renderCards();
  feedback.className = "feedback hidden";
  feedback.replaceChildren();
}

function showResult() {
  const result = resultTemplate.content.cloneNode(true);
  result.querySelector("#resultScore").textContent = `スコアは ${state.score} / ${state.questions.length} です。`;
  const reviewList = result.querySelector("#reviewList");

  if (state.turnMistakes.length === 0) {
    const perfect = document.createElement("p");
    perfect.textContent = state.mode === "review"
      ? "復習セットを全問正解しました。正解した問題は復習リストから外れています。"
      : "全問正解です。語順の感覚がかなり安定しています。";
    reviewList.appendChild(perfect);
  } else {
    state.turnMistakes.forEach((mistake, index) => {
      const item = document.createElement("article");
      item.className = "review-item";
      item.innerHTML = `
        <strong>${index + 1}. ${mistake.ja}</strong>
        <p>あなたの答え: ${mistake.yours}</p>
        <p>正解: ${mistake.correct}</p>
        <p>${mistake.explanation}</p>
      `;
      reviewList.appendChild(item);
    });
  }

  selectorPanel.classList.add("hidden");
  questionPanel.classList.add("hidden");
  tipsSection.classList.add("hidden");
  feedback.className = "feedback";
  feedback.replaceChildren(result);

  document.querySelector("#restartBtn").addEventListener("click", () => {
    showPracticePanels();
    resetTurn();
  });
  document.querySelector("#backToSetBtn").addEventListener("click", () => {
    showPracticePanels();
    startSet();
  });
}

function showPracticePanels() {
  selectorPanel.classList.remove("hidden");
  questionPanel.classList.remove("hidden");
  tipsSection.classList.remove("hidden");
  feedback.className = "feedback hidden";
  feedback.replaceChildren();
}

populateSetSelect();
updateReviewButton();

checkBtn.addEventListener("click", checkAnswer);
resetBtn.addEventListener("click", resetCurrent);
nextBtn.addEventListener("click", nextQuestion);
startSetBtn.addEventListener("click", startSet);
reviewMistakesBtn.addEventListener("click", startReview);
levelSelect.addEventListener("change", () => {
  state.level = levelSelect.value;
  setSelect.value = "0";
});

startSet();
