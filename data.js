/**
 * 放課後スクール脱出大作戦！〜3つの鍵とチャレンジテスト〜
 * ステージ・問題データ（数学37問・英語34問・国語43問 ＝ 全114問）
 * 過去問ベース61問 ＋ 次回予想問題53問
 */

window.GAME_DATA = {
  stages: [
    {
      id: 'math',
      order: 1,
      name: '数学の部屋',
      shortName: '数学',
      subtitle: '正負の数・文字式・方程式・関数・比例反比例',
      roomLabel: '1-A 数学教室',
      keyName: '青の脱出の鍵',
      icon: '📐',
      theme: 'math',
      description: '黒板の数式やグラフに隠された謎を解き明かし、青い鍵を見つけ出そう！',
      questions: [
        {
          id: 'math_01',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '正負の数',
          promptHtml: `
            <p class="q-lead"><span class="math-var">a</span> が負の数のとき、計算の結果が<strong>必ず正の数</strong>になるものを1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">1 + <i>a</i></span>' },
            { label: 'イ', html: '<span class="math-expr">1 &times; <i>a</i></span>' },
            { label: 'ウ', html: '<span class="math-expr">1 &minus; <i>a</i></span>' },
            { label: 'エ', html: '<span class="math-expr">1 &divide; <i>a</i></span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：1 − a',
          explanationHtml: '負の数をひくことは正の数をたすことと同じなので、<span class="math-expr">1 &minus; <i>a</i></span> は必ず1より大きい正の数になります。たとえば <span class="math-expr"><i>a</i> = &minus;2</span> なら <span class="math-expr">1 &minus; (&minus;2) = 3</span> です。'
        },
        {
          id: 'math_02',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '正負の数の利用',
          promptHtml: `
            <p class="q-lead">1日の弁当の販売数の目標を<strong>100個</strong>とします。ある1週間（日〜土）の販売数と目標との差が下の表のとおりであるとき、この1週間の弁当の販売数の合計を求めなさい。（数字のみで入力）</p>
            <div class="mini-table-wrap">
              <table class="mini-table" aria-label="1週間の目標との差">
                <tbody>
                  <tr><th>曜日</th><td>日</td><td>月</td><td>火</td><td>水</td><td>木</td><td>金</td><td>土</td></tr>
                  <tr><th>目標との差</th><td>&minus;6</td><td>+12</td><td>&minus;9</td><td>+5</td><td>0</td><td>+10</td><td>&minus;7</td></tr>
                </tbody>
              </table>
            </div>
          `,
          placeholder: '例：700',
          hint: '合計の個数を数字のみで入力しよう',
          answer: '705',
          correctDisplay: '705',
          explanationHtml: '差の合計は <span class="math-expr">&minus;6 + 12 &minus; 9 + 5 + 0 + 10 &minus; 7 = +5</span>。目標の7日分は <span class="math-expr">100 &times; 7 = 700</span> 個なので、<span class="math-expr">700 + 5 = 705</span> 個です。'
        },
        {
          id: 'math_03',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '文字式の表し方',
          promptHtml: `
            <p class="q-lead"><span class="math-expr highlight-expr"><i>x</i> &times; 3 &divide; 7</span> を、乗法の記号 &times;、除法の記号 &divide; を使わずに表したとき、正しいものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">21<i>x</i></span>' },
            { label: 'イ', html: '<span class="math-expr"><span class="frac"><span class="num"><i>x</i></span><span class="den">21</span></span></span>' },
            { label: 'ウ', html: '<span class="math-expr"><span class="frac"><span class="num">7<i>x</i></span><span class="den">3</span></span></span>' },
            { label: 'エ', html: '<span class="math-expr"><span class="frac"><span class="num">3<i>x</i></span><span class="den">7</span></span></span>' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：3x / 7',
          explanationHtml: '<span class="math-expr"><i>x</i> &times; 3 = 3<i>x</i></span> となり、それを7で割るので <span class="math-expr"><span class="frac"><span class="num">3<i>x</i></span><span class="den">7</span></span></span> となります。'
        },
        {
          id: 'math_04',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '文字式の計算',
          promptHtml: `
            <p class="q-lead"><span class="math-expr highlight-expr">&minus;2(3<i>x</i> &minus; 5) + (7<i>x</i> &minus; 8)</span> を計算しなさい。（例: <span class="math-expr"><i>x</i>+2</span>）</p>
          `,
          placeholder: '例：x+2',
          hint: '文字式を入力しよう（スペースや全角・半角は自動でそろえて判定するよ）',
          answer: 'x+2',
          acceptableAnswers: ['x+2', '2+x', '1x+2'],
          correctDisplay: 'x + 2',
          explanationHtml: 'かっこをはずすと <span class="math-expr">&minus;6<i>x</i> + 10 + 7<i>x</i> &minus; 8</span> となり、同類項をまとめると <span class="math-expr"><i>x</i> + 2</span> になります。'
        },
        {
          id: 'math_05',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '式の値',
          promptHtml: `
            <p class="q-lead"><span class="math-expr"><i>x</i> = &minus;3</span>、<span class="math-expr"><i>y</i> = 6</span> のとき、式 <span class="math-expr highlight-expr">2<i>x</i> + 5<i>y</i></span> の値を求めなさい。（数字で入力）</p>
          `,
          placeholder: '例：12',
          hint: '計算結果の数字を入力しよう（半角・全角どちらでもOK）',
          answer: '24',
          correctDisplay: '24',
          explanationHtml: '<span class="math-expr"><i>x</i> = &minus;3</span>、<span class="math-expr"><i>y</i> = 6</span> を代入すると、<span class="math-expr">2 &times; (&minus;3) + 5 &times; 6 = &minus;6 + 30 = 24</span> です。'
        },
        {
          id: 'math_06',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '不等式',
          promptHtml: `
            <p class="q-lead">1枚85円のはがきを <span class="math-var">x</span> 枚と、1枚110円の郵便切手を <span class="math-var">y</span> 枚買ったときの料金の合計は<strong>800円以下</strong>でした。この数量の関係を表した式を選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">85<i>x</i> + 110<i>y</i> &gt; 800</span>' },
            { label: 'イ', html: '<span class="math-expr">85<i>x</i> + 110<i>y</i> &ge; 800</span>' },
            { label: 'ウ', html: '<span class="math-expr">85<i>x</i> + 110<i>y</i> = 800</span>' },
            { label: 'エ', html: '<span class="math-expr">85<i>x</i> + 110<i>y</i> &lt; 800</span>' },
            { label: 'オ', html: '<span class="math-expr">85<i>x</i> + 110<i>y</i> &le; 800</span>' }
          ],
          correctIndex: 4,
          correctDisplay: 'オ：85x + 110y ≦ 800',
          explanationHtml: '「800円以下」は800円を含んでそれより小さいことを表すので、不等号 <strong>≦</strong> を使います。'
        },
        {
          id: 'math_07',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '一次方程式',
          promptHtml: `
            <p class="q-lead">一次方程式 <span class="math-expr highlight-expr">12<i>x</i> + 9 = 7<i>x</i> &minus; 11</span> を解きなさい。（<span class="math-expr"><i>x</i> =</span> に当てはまる数値を入力）</p>
          `,
          inputPrefix: 'x =',
          placeholder: '例：-2',
          hint: 'x に当てはまる数値を入力しよう（マイナスの記号は全角でもOK）',
          answer: '-4',
          correctDisplay: '-4',
          explanationHtml: '移項すると <span class="math-expr">12<i>x</i> &minus; 7<i>x</i> = &minus;11 &minus; 9</span>、<span class="math-expr">5<i>x</i> = &minus;20</span>。両辺を5で割ると <span class="math-expr"><i>x</i> = &minus;4</span> です。'
        },
        {
          id: 'math_08',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '比例式',
          promptHtml: `
            <p class="q-lead">比例式 <span class="math-expr highlight-expr">(<i>x</i> + 2) : 9 = 10 : 6</span> が成り立つとき、<span class="math-var">x</span> の値を求めなさい。</p>
          `,
          inputPrefix: 'x =',
          placeholder: '数字を入力',
          hint: '比例式の性質を使って x の値を求めよう',
          answer: '13',
          correctDisplay: '13',
          explanationHtml: '外項の積と内項の積は等しいので <span class="math-expr">6(<i>x</i> + 2) = 90</span>。両辺を6で割ると <span class="math-expr"><i>x</i> + 2 = 15</span> より <span class="math-expr"><i>x</i> = 13</span> です。'
        },
        {
          id: 'math_09',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '方程式の解',
          promptHtml: `
            <p class="q-lead">一次方程式 <span class="math-expr highlight-expr">2<i>x</i> = &minus;3<i>x</i> + 5</span> について、<span class="math-expr"><i>x</i> = 1</span> のとき左辺も右辺も <strong>2</strong> になりました。この方程式の解について正しいものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr"><i>x</i> = 1</span> のとき左辺と右辺の値はともに 2 になるので、2 はこの方程式の解である。' },
            { label: 'イ', html: '<span class="math-expr"><i>x</i> = 1</span> のとき左辺と右辺の値はともに 2 になるので、1 はこの方程式の解である。' },
            { label: 'ウ', html: '<span class="math-expr"><i>x</i> = 1</span> のとき左辺と右辺の値はともに 2 になるので、1 と 2 はこの方程式の解である。' },
            { label: 'エ', html: '&minus;2 から 3 までの整数の中には、この方程式の解はない。' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：1 はこの方程式の解である。',
          explanationHtml: '方程式を成り立たせる文字 <span class="math-var">x</span> の値が「解」なので、左辺と右辺を等しくした <strong>1</strong> が解です。'
        },
        {
          id: 'math_10',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '方程式の利用',
          promptHtml: `
            <p class="q-lead">2日間できゅうりを合計<strong>850本</strong>販売しました。1日目は3本100円、2日目は1本30円で売り、1日目の売上は2日目より3000円多くなりました。1日目の本数を <span class="math-var">x</span> 本として下の方程式をつくるとき、空欄に入る式を答えなさい。</p>
            <div class="quote-box" style="background:#f0f7ff;border-color:#74c0fc;color:#1864ab;">
              <span class="math-expr"><span class="frac"><span class="num">100<i>x</i></span><span class="den">3</span></span> = <span class="blank-slot">[ 空欄 ]</span> + 3000</span>
            </div>
          `,
          placeholder: '例：30(850-x)',
          hint: '2日目の売上を表す文字式を入力しよう（全角かっこ・スペースは自動調整されるよ）',
          answer: '30(850-x)',
          acceptableAnswers: ['30(850-x)', '30*(850-x)', '30×(850-x)', '(850-x)*30', '(850-x)×30', '(850-x)30'],
          correctDisplay: '30(850 - x)',
          explanationHtml: '2日目に売った本数は <span class="math-expr">(850 &minus; <i>x</i>)</span> 本なので、1本30円の売上は <span class="math-expr">30(850 &minus; <i>x</i>)</span> 円となります。'
        },
        {
          id: 'math_11',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '関数',
          promptHtml: `
            <p class="q-lead"><span class="math-var">y</span> が <span class="math-var">x</span> の<strong>関数</strong>であるものを1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '縦の長さが <span class="math-var">x</span> cm の長方形の横の長さは <span class="math-var">y</span> cm である。' },
            { label: 'イ', html: '底辺の長さが <span class="math-var">x</span> cm の三角形の高さは <span class="math-var">y</span> cm である。' },
            { label: 'ウ', html: '上底の長さが <span class="math-var">x</span> cm の台形の下底の長さは <span class="math-var">y</span> cm である。' },
            { label: 'エ', html: '直径が <span class="math-var">x</span> cm の円の半径は <span class="math-var">y</span> cm である。' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：直径が x cm の円の半径は y cm である。',
          explanationHtml: '<span class="math-var">x</span> の値が決まると <span class="math-var">y</span> の値がただ1つに決まる関係が関数です。直径 <span class="math-var">x</span> が決まれば半径 <span class="math-expr"><i>y</i> = <span class="frac"><span class="num"><i>x</i></span><span class="den">2</span></span></span> が1つに決まります。'
        },
        {
          id: 'math_12',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '反比例の表',
          promptHtml: `
            <p class="q-lead"><span class="math-var">y</span> は <span class="math-var">x</span> に反比例しています。<span class="math-expr"><i>x</i> = 1</span> のとき <span class="math-expr"><i>y</i> = 12</span>、<span class="math-expr"><i>x</i> = 2</span> のとき <span class="math-expr"><i>y</i> = 6</span> です。<span class="math-expr"><i>x</i> = 3</span> のときの <span class="math-var">y</span> の値を求めなさい。</p>
            <div class="mini-table-wrap">
              <table class="mini-table" aria-label="反比例の対応表">
                <tbody>
                  <tr><th><i>x</i></th><td>1</td><td>2</td><td class="highlight-cell">3</td></tr>
                  <tr><th><i>y</i></th><td>12</td><td>6</td><td class="highlight-cell">?</td></tr>
                </tbody>
              </table>
            </div>
          `,
          inputPrefix: 'y =',
          placeholder: '数字を入力',
          hint: '表の「?」に入る数字を入力しよう',
          answer: '4',
          correctDisplay: '4',
          explanationHtml: '反比例では <span class="math-expr"><i>x</i> &times; <i>y</i></span> の値が一定（ここでは <span class="math-expr">1 &times; 12 = 12</span>）なので、<span class="math-expr"><i>y</i> = 12 &divide; 3 = 4</span> です。'
        },
        {
          id: 'math_13',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '反比例の関係',
          promptHtml: `
            <p class="q-lead"><span class="math-var">x</span> と <span class="math-var">y</span> の関係が <span class="math-expr highlight-expr"><i>y</i> = <span class="frac"><span class="num">5</span><span class="den"><i>x</i></span></span></span> で表されるものを1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '5gの袋に <span class="math-var">x</span> gの小麦粉を入れたときの全体の重さは <span class="math-var">y</span> gである。' },
            { label: 'イ', html: '5mのリボンを <span class="math-var">x</span> 人で同じ長さに分けたときの1人分のリボンの長さは <span class="math-var">y</span> mである。' },
            { label: 'ウ', html: '<span class="math-var">x</span> ページの本を5ページ読んだときの残りのページ数は <span class="math-var">y</span> ページである。' },
            { label: 'エ', html: '分速 <span class="math-var">x</span> mの速さで5分間進むときの道のりは <span class="math-var">y</span> mである。' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：5mのリボンを x 人で同じ長さに分けたときの1人分のリボンの長さは y mである。',
          explanationHtml: '1人分の長さは「全体の長さ &divide; 人数」なので <span class="math-expr"><i>y</i> = 5 &divide; <i>x</i> = <span class="frac"><span class="num">5</span><span class="den"><i>x</i></span></span></span> となります。'
        },
        {
          id: 'math_14',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '関数（別年度）',
          promptHtml: `
            <p class="q-lead"><span class="math-var">y</span> が <span class="math-var">x</span> の<strong>関数</strong>であるものを1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '底辺の長さが <span class="math-var">x</span> cm の三角形の面積は <span class="math-var">y</span> cm&sup2; である。' },
            { label: 'イ', html: '<span class="math-var">x</span> 歳の人の体重は <span class="math-var">y</span> kg である。' },
            { label: 'ウ', html: '周の長さが <span class="math-var">x</span> cm の長方形の縦の長さは <span class="math-var">y</span> cm である。' },
            { label: 'エ', html: '<span class="math-var">x</span> より 1 大きい数は <span class="math-var">y</span> である。' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：x より 1 大きい数は y である。',
          explanationHtml: '<span class="math-expr"><i>y</i> = <i>x</i> + 1</span> となり、<span class="math-var">x</span> が決まると <span class="math-var">y</span> がただ1つに決まります。'
        },
        {
          id: 'math_15',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '比例の性質',
          promptHtml: `
            <p class="q-lead"><span class="math-var">y</span> が <span class="math-var">x</span> に比例し、比例定数が <strong>4</strong> のとき、<span class="math-var">x</span> の値とそれに対応する <span class="math-var">y</span> の値について正しいものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-var">x</span> の値と <span class="math-var">y</span> の値の和は、いつも 4 である。' },
            { label: 'イ', html: '<span class="math-var">y</span> の値から <span class="math-var">x</span> の値をひいた差は、いつも 4 である。' },
            { label: 'ウ', html: '<span class="math-var">x</span> の値と <span class="math-var">y</span> の値の積は、いつも 4 である。' },
            { label: 'エ', html: '<span class="math-var">x</span> の値が 0 でないとき、<span class="math-var">y</span> の値を <span class="math-var">x</span> の値でわった商は、いつも 4 である。' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：x が 0 でないとき、y を x でわった商は、いつも 4 である。',
          explanationHtml: '比例 <span class="math-expr"><i>y</i> = 4<i>x</i></span> より、<span class="math-expr"><span class="frac"><span class="num"><i>y</i></span><span class="den"><i>x</i></span></span> = 4</span>（商が常に4）となります。'
        },
        {
          id: 'math_16',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '反比例のグラフ',
          promptHtml: `
            <p class="q-lead">反比例 <span class="math-expr highlight-expr"><i>y</i> = &minus;<span class="frac"><span class="num">25</span><span class="den"><i>x</i></span></span></span> のグラフ上にある点の座標を選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">(&minus;25, 1)</span>' },
            { label: 'イ', html: '<span class="math-expr">(1, 25)</span>' },
            { label: 'ウ', html: '<span class="math-expr">(&minus;25, 5)</span>' },
            { label: 'エ', html: '<span class="math-expr">(5, 25)</span>' }
          ],
          correctIndex: 0,
          correctDisplay: 'ア：(-25, 1)',
          explanationHtml: '<span class="math-expr"><i>x</i> &times; <i>y</i> = &minus;25</span> となる座標を探します。<span class="math-expr">(&minus;25) &times; 1 = &minus;25</span> なのでアが正解です。'
        },
        {
          id: 'math_17',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '比例の利用',
          promptHtml: `
            <p class="q-lead">線分OPが回転するとき、<span class="math-var">x</span> 秒間に回転する角度を <span class="math-var">y</span> 度とします。<span class="math-expr"><i>x</i> = 5</span> のとき <span class="math-expr"><i>y</i> = 30</span>、<span class="math-expr"><i>x</i> = 10</span> のとき <span class="math-expr"><i>y</i> = 60</span> です。<span class="math-expr"><i>y</i> = <i>a</i><i>x</i></span> の比例定数 <span class="math-var">a</span> を求めなさい。</p>
          `,
          inputPrefix: 'a =',
          placeholder: '数字を入力',
          hint: '比例定数 a を数字で入力しよう',
          answer: '6',
          correctDisplay: '6',
          explanationHtml: '<span class="math-expr"><i>a</i> = <span class="frac"><span class="num"><i>y</i></span><span class="den"><i>x</i></span></span> = <span class="frac"><span class="num">30</span><span class="den">5</span></span> = 6</span> です。'
        },
        {
          id: 'math_18',
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '変域',
          promptHtml: `
            <p class="q-lead">時間をはかり始めてから <span class="math-var">x</span> 秒間に線分OPが回転し、<strong>1分後</strong>に元の位置と重なるまでの <span class="math-var">x</span> の変域として最も適しているものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">0 &le; <i>x</i> &le; 1</span>' },
            { label: 'イ', html: '<span class="math-expr">0 &le; <i>x</i> &le; 12</span>' },
            { label: 'ウ', html: '<span class="math-expr">0 &le; <i>x</i> &le; 60</span>' },
            { label: 'エ', html: '<span class="math-expr">0 &le; <i>x</i> &le; 360</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：0 ≦ x ≦ 60',
          explanationHtml: '<span class="math-var">x</span> の単位は「秒」であり、1分は60秒なので <span class="math-expr">0 &le; <i>x</i> &le; 60</span> です。'
        },
        /* ==================== 次回予想問題（数学 19問） ==================== */
        {
          id: 'pred_math_01',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '正負の数の性質（毎年必出）',
          promptHtml: `
            <p class="q-lead"><span class="math-var">a</span> が正の数、<span class="math-var">b</span> が負の数のとき、計算の結果が<strong>必ず負の数</strong>になるものを1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr"><i>a</i> + <i>b</i></span>' },
            { label: 'イ', html: '<span class="math-expr"><i>a</i> &minus; <i>b</i></span>' },
            { label: 'ウ', html: '<span class="math-expr"><i>b</i> &minus; <i>a</i></span>' },
            { label: 'エ', html: '<span class="math-expr"><i>a</i> &times; (&minus;<i>b</i>)</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：b − a',
          explanationHtml: '負の数から正の数をひくと、必ずさらに小さい負の数になる（例：<span class="math-expr">&minus;1 &minus; 3 = &minus;4</span>）。過去問では「必ず正になる式」が続いたため、次回は「必ず負」への変化に注意。'
        },
        {
          id: 'pred_math_02',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '素因数分解（R5・R6出題）',
          promptHtml: `
            <p class="q-lead"><strong>180</strong> を素因数分解しなさい。</p>
          `,
          placeholder: '例：2^2 × 3^2 × 5',
          hint: '累乗は「^2」または「²」、かけ算は「×」または「*」で入力しよう',
          answer: '2^2 × 3^2 × 5',
          acceptableAnswers: ['2^2 × 3^2 × 5', '2^2×3^2×5', '2²×3²×5', '2^2*3^2*5', '2^2x3^2x5'],
          correctDisplay: '2² × 3² × 5（2^2 × 3^2 × 5）',
          explanationHtml: '<span class="math-expr">180 = 2 &times; 2 &times; 3 &times; 3 &times; 5 = 2&sup2; &times; 3&sup2; &times; 5</span>。2・3・5の累乗が混ざる数が狙われやすい。'
        },
        {
          id: 'pred_math_03',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '文字式の計算（毎年必出）',
          promptHtml: `
            <p class="q-lead"><span class="math-expr highlight-expr">3(2<i>x</i> &minus; 4) &minus; (5<i>x</i> &minus; 7)</span> を計算しなさい。</p>
          `,
          placeholder: '例：x - 5',
          hint: '計算結果の文字式を入力しよう（スペースや全角・半角は自動でそろえるよ）',
          answer: 'x - 5',
          acceptableAnswers: ['x - 5', 'x-5', '-5+x', '1x-5'],
          correctDisplay: 'x − 5',
          explanationHtml: '<span class="math-expr">6<i>x</i> &minus; 12 &minus; 5<i>x</i> + 7 = <i>x</i> &minus; 5</span>。後ろのかっこを外す際の符号ミス（<span class="math-expr">&minus;(&minus;7) = +7</span>）が頻出のひっかけ。'
        },
        {
          id: 'pred_math_04',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '不等式（毎年必出）',
          promptHtml: `
            <p class="q-lead">1本120円のペンを <span class="math-var">x</span> 本と、1冊150円のノートを <span class="math-var">y</span> 冊買ったときの代金の合計は<strong>1000円未満</strong>でした。この数量の関係を不等式で表しなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">120<i>x</i> + 150<i>y</i> &gt; 1000</span>' },
            { label: 'イ', html: '<span class="math-expr">120<i>x</i> + 150<i>y</i> &ge; 1000</span>' },
            { label: 'ウ', html: '<span class="math-expr">120<i>x</i> + 150<i>y</i> &lt; 1000</span>' },
            { label: 'エ', html: '<span class="math-expr">120<i>x</i> + 150<i>y</i> &le; 1000</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：120x + 150y < 1000',
          explanationHtml: '「未満」はその数を含まず小さいことを表すため <strong>&lt;</strong> を用いる。過去問で「以下（≦）」が続いたため、次回は「未満（&lt;）」や「以上（≧）」に注意。'
        },
        {
          id: 'pred_math_05',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '一次方程式（毎年必出）',
          promptHtml: `
            <p class="q-lead">一次方程式 <span class="math-expr highlight-expr">9<i>x</i> &minus; 5 = 4<i>x</i> + 15</span> を解きなさい。</p>
          `,
          placeholder: '例：x = 4（または 4）',
          hint: '「x = 4」または数値「4」だけで入力してもOK！',
          answer: 'x = 4',
          acceptableAnswers: ['x = 4', 'x=4', '4'],
          correctDisplay: 'x = 4',
          explanationHtml: '移項して <span class="math-expr">5<i>x</i> = 20</span> より <span class="math-expr"><i>x</i> = 4</span>。'
        },
        {
          id: 'pred_math_06',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '関数の定義（毎年必出）',
          promptHtml: `
            <p class="q-lead"><span class="math-var">y</span> が <span class="math-var">x</span> の<strong>関数</strong>であるものを1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '面積が 24 cm&sup2; の長方形の縦の長さが <span class="math-var">x</span> cm のとき、横の長さは <span class="math-var">y</span> cm である。' },
            { label: 'イ', html: '年齢が <span class="math-var">x</span> 歳の人の身長は <span class="math-var">y</span> cm である。' },
            { label: 'ウ', html: '周の長さが <span class="math-var">x</span> cm の長方形の面積は <span class="math-var">y</span> cm&sup2; である。' },
            { label: 'エ', html: '底辺が <span class="math-var">x</span> cm の平行四辺形の面積は <span class="math-var">y</span> cm&sup2; である。' }
          ],
          correctIndex: 0,
          correctDisplay: 'ア：面積が 24 cm² の長方形の縦の長さが x cm のとき、横の長さは y cm である。',
          explanationHtml: '<span class="math-var">x</span> の値が決まると <span class="math-var">y</span> の値がただ1つに決まる関係が関数。アは <span class="math-expr"><i>y</i> = <span class="frac"><span class="num">24</span><span class="den"><i>x</i></span></span></span> と1つに決まる。'
        },
        {
          id: 'pred_math_07_1',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '規則性の記述（大問7対策）',
          promptHtml: `
            <div class="qa-mini-box" style="margin-top:0;margin-bottom:10px;">
              <p><strong>【条件】</strong>同じ長さの棒を並べて、正六角形を横に <span class="math-var">n</span> 個つなげた図形を作ります（1個なら6本、2個なら11本、3個なら16本）。</p>
            </div>
            <p class="q-lead">(1) 正六角形を<strong>5個</strong>つなげた図形を作るのに必要な棒の本数を求めなさい。</p>
          `,
          placeholder: '数字を入力（単位なしOK）',
          hint: '棒の本数を入力しよう（「26」「26本」どちらでもOK）',
          answer: '26',
          acceptableAnswers: ['26', '26本'],
          correctDisplay: '26 本',
          explanationHtml: '<span class="math-expr">5 &times; 5 + 1 = 26</span>（本）。'
        },
        {
          id: 'pred_math_07_2',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'descriptive',
          category: '規則性の記述（大問7対策）',
          promptHtml: `
            <div class="qa-mini-box" style="margin-top:0;margin-bottom:10px;">
              <p><strong>【条件】</strong>同じ長さの棒を並べて、正六角形を横に <span class="math-var">n</span> 個つなげた図形を作ります（1個なら6本、2個なら11本、3個なら16本）。</p>
            </div>
            <p class="q-lead">(2) 正六角形を <span class="math-var">n</span> 個つなげた図形を作るのに必要な棒の本数を、<span class="math-var">n</span> を使った式で表し、その求め方を説明しなさい。</p>
          `,
          placeholder: '式と求め方の説明を入力しよう（例：1個目は6本、2個目以降は5本ずつ増えるので 5n + 1 本）',
          hint: 'n を使った式（5n + 1 など）と求め方を書いて「決定！」を押そう',
          answer: '5n + 1',
          keywordMode: 'any',
          keywordGroups: [['5n+1', '1+5n']],
          correctDisplay: '5n + 1（本）',
          sampleAnswer: '1個目の正六角形を棒6本で作ったあと、2個目以降は1個増やすごとに棒を5本ずつ (n - 1) 回加えるので、6 + 5(n - 1) = 6 + 5n - 5 = 5n + 1（本）。',
          explanationHtml: '1個目の正六角形を棒6本で作ったあと、2個目以降は1個増やすごとに棒を5本ずつ <span class="math-expr">(<i>n</i> &minus; 1)</span> 回加えるので、<span class="math-expr">6 + 5(<i>n</i> &minus; 1) = 6 + 5<i>n</i> &minus; 5 = 5<i>n</i> + 1</span>（本）。'
        },
        {
          id: 'pred_math_08',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '基準との差と平均（大問1対策）',
          promptHtml: `
            <p class="q-lead">あるパン屋では、1日に売るメロンパンの個数の目標を<strong>100個</strong>としています。下の表は、ある5日間について目標の100個との差をまとめたものです（多い場合は正の数、少ない場合は負の数）。この5日間の1日に売れた個数の平均が<strong>102個</strong>のとき、5日目の目標との差に当てはまる数を求めなさい。</p>
            <div class="mini-table-wrap">
              <table class="mini-table" aria-label="5日間の目標との差">
                <tbody>
                  <tr><th>1日目</th><th>2日目</th><th>3日目</th><th>4日目</th><th>5日目</th></tr>
                  <tr><td>&minus;4</td><td>+8</td><td>&minus;5</td><td>+6</td><td class="highlight-cell">□</td></tr>
                </tbody>
              </table>
            </div>
          `,
          placeholder: '例：+5（または 5）',
          hint: '□に当てはまる数を入力しよう（+5 / 5 どちらでもOK）',
          answer: '+5',
          acceptableAnswers: ['+5', '5'],
          correctDisplay: '+5',
          explanationHtml: '平均が目標より <span class="math-expr">+2</span> 個多いので、5日間の差の合計は <span class="math-expr">+2 &times; 5 = +10</span>。<span class="math-expr">&minus;4 + 8 &minus; 5 + 6 = +5</span> なので、残りは <span class="math-expr">+10 &minus; 5 = +5</span>。'
        },
        {
          id: 'pred_math_09_1',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'number',
          category: '式の値と比例式（大問2・大問3対策）',
          promptHtml: `
            <p class="q-lead">(1) <span class="math-expr"><i>x</i> = &minus;4</span>、<span class="math-expr"><i>y</i> = 3</span> のとき、式 <span class="math-expr highlight-expr"><i>x</i>&sup2; &minus; 2<i>y</i></span> の値を求めなさい。</p>
          `,
          placeholder: '数字を入力',
          hint: '計算結果の数字を入力しよう',
          answer: '10',
          acceptableAnswers: ['10'],
          correctDisplay: '10',
          explanationHtml: '<span class="math-expr">(&minus;4)&sup2; &minus; 2 &times; 3 = 16 &minus; 6 = 10</span>。<span class="math-expr">(&minus;4)&sup2;</span> を <span class="math-expr">&minus;16</span> にしないよう注意。'
        },
        {
          id: 'pred_math_09_2',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '式の値と比例式（大問2・大問3対策）',
          promptHtml: `
            <p class="q-lead">(2) 比例式 <span class="math-expr highlight-expr">(<i>x</i> &minus; 3) : 6 = 5 : 2</span> が成り立つとき、<span class="math-var">x</span> の値を求めなさい。</p>
          `,
          placeholder: '例：x = 18（または 18）',
          hint: '「x = 18」または数値「18」だけで入力してもOK！',
          answer: 'x = 18',
          acceptableAnswers: ['x = 18', 'x=18', '18'],
          correctDisplay: 'x = 18',
          explanationHtml: '内項の積＝外項の積より <span class="math-expr">2(<i>x</i> &minus; 3) = 30</span>、<span class="math-expr">2<i>x</i> &minus; 6 = 30</span>、<span class="math-expr">2<i>x</i> = 36</span> より <span class="math-expr"><i>x</i> = 18</span>。'
        },
        {
          id: 'pred_math_10_1',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '方程式の文章題・立式の意味（大問3対策）',
          promptHtml: `
            <div class="qa-mini-box" style="margin-top:0;margin-bottom:10px;">
              <p><strong>【条件】</strong>家から駅まで歩いて往復しました。行きは分速 60 m、帰りは分速 90 m で歩いたところ、行きにかかった時間は帰りにかかった時間より10分長くなりました。</p>
            </div>
            <p class="q-lead">(1) 家から駅までの道のりを <span class="math-var">x</span> m として方程式 <span class="math-expr highlight-expr"><span class="frac"><span class="num"><i>x</i></span><span class="den">60</span></span> = <span class="frac"><span class="num"><i>x</i></span><span class="den">90</span></span> + 10</span> をつくりました。この方程式の両辺が表している数量として正しいものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '行きにかかった時間' },
            { label: 'イ', html: '帰りにかかった時間' },
            { label: 'ウ', html: '行きの道のり' },
            { label: 'エ', html: '帰りの道のり' }
          ],
          correctIndex: 0,
          correctDisplay: 'ア：行きにかかった時間',
          explanationHtml: '<span class="math-expr"><span class="frac"><span class="num"><i>x</i></span><span class="den">60</span></span></span> は「道のり &divide; 行きの速さ」なので「<strong>行きにかかった時間</strong>」を表す。'
        },
        {
          id: 'pred_math_10_2',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '方程式の文章題・立式の意味（大問3対策）',
          promptHtml: `
            <div class="qa-mini-box" style="margin-top:0;margin-bottom:10px;">
              <p><strong>【条件】</strong>家から駅まで歩いて往復しました。行きは分速 60 m、帰りは分速 90 m で歩いたところ、行きにかかった時間は帰りにかかった時間より10分長くなりました。</p>
            </div>
            <p class="q-lead">(2) 行きにかかった時間を <span class="math-var">x</span> 分として道のりに着目した方程式をつくると、<span class="math-expr">60<i>x</i> = <span class="blank-slot">( &nbsp;&nbsp;&nbsp; )</span></span> となります。（　）に当てはまる式を <span class="math-var">x</span> を使って書きなさい。</p>
          `,
          placeholder: '例：90(x - 10)',
          hint: '帰りの道のりを x を使った式で入力しよう',
          answer: '90(x - 10)',
          acceptableAnswers: ['90(x - 10)', '90(x-10)', '90*(x-10)', '90×(x-10)', '(x-10)*90', '(x-10)×90'],
          correctDisplay: '90(x − 10)',
          explanationHtml: '帰りにかかった時間は <span class="math-expr">(<i>x</i> &minus; 10)</span> 分なので、帰りの道のりは <span class="math-expr">90(<i>x</i> &minus; 10)</span> と表せる。'
        },
        {
          id: 'pred_math_11_1',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '座標・反比例の表・比例の利用（大問4対策）',
          promptHtml: `
            <p class="q-lead">(1) <span class="math-var">x</span> 座標が<strong>負の数</strong>であり、<span class="math-var">y</span> 座標が<strong>正の数</strong>である座標を1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">(2, 5)</span>' },
            { label: 'イ', html: '<span class="math-expr">(&minus;3, 4)</span>' },
            { label: 'ウ', html: '<span class="math-expr">(&minus;4, &minus;1)</span>' },
            { label: 'エ', html: '<span class="math-expr">(5, &minus;2)</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：(-3, 4)',
          explanationHtml: '<span class="math-expr"><i>x</i> &lt; 0</span> かつ <span class="math-expr"><i>y</i> &gt; 0</span> となるのは <span class="math-expr">(&minus;3, 4)</span>。'
        },
        {
          id: 'pred_math_11_2',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '座標・反比例の表・比例の利用（大問4対策）',
          promptHtml: `
            <p class="q-lead">(2) 次のア〜エのうち、<span class="math-var">y</span> が <span class="math-var">x</span> に<strong>反比例する関係</strong>を表している表を1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr"><i>x</i> = &minus;2, &minus;1, 1, 2</span> のとき <span class="math-expr"><i>y</i> = &minus;4, &minus;2, 2, 4</span>' },
            { label: 'イ', html: '<span class="math-expr"><i>x</i> = &minus;2, &minus;1, 1, 2</span> のとき <span class="math-expr"><i>y</i> = 4, 8, &minus;8, &minus;4</span>' },
            { label: 'ウ', html: '<span class="math-expr"><i>x</i> = &minus;2, &minus;1, 1, 2</span> のとき <span class="math-expr"><i>y</i> = 6, 3, &minus;3, &minus;6</span>' },
            { label: 'エ', html: '<span class="math-expr"><i>x</i> = &minus;2, &minus;1, 1, 2</span> のとき <span class="math-expr"><i>y</i> = &minus;1, 0, 2, 3</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：x = -2, -1, 1, 2 のとき y = 4, 8, -8, -4',
          explanationHtml: '反比例は <span class="math-expr"><i>x</i> &times; <i>y</i></span> が常に一定になる。イはすべて <span class="math-expr"><i>x</i> &times; <i>y</i> = &minus;8</span>。'
        },
        {
          id: 'pred_math_11_3a',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '座標・反比例の表・比例の利用（大問4対策）',
          promptHtml: `
            <div class="qa-mini-box" style="margin-top:0;margin-bottom:10px;">
              <p><strong>【条件】</strong>ジュースの原液が 200 mL あり、原液 20 mL に対して水 80 mL の割合で混ぜてジュースを作ります。使う原液を <span class="math-var">x</span> mL、混ぜる水を <span class="math-var">y</span> mL とします。</p>
            </div>
            <p class="q-lead">(3) ① <span class="math-var">x</span> の変域を求めなさい。</p>
          `,
          placeholder: '例：0≦x≦200（または 0<=x<=200）',
          hint: '「≦」でも「<=」でも判定できるよ',
          answer: '0≦x≦200',
          acceptableAnswers: ['0≦x≦200', '0 ≦ x ≦ 200', '0<=x<=200', '0 <= x <= 200'],
          correctDisplay: '0 ≦ x ≦ 200',
          explanationHtml: '原液は最大 200 mL までしか使えないため、<span class="math-expr">0 &le; <i>x</i> &le; 200</span> になります。'
        },
        {
          id: 'pred_math_11_3b',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'input',
          inputKind: 'expr',
          category: '座標・反比例の表・比例の利用（大問4対策）',
          promptHtml: `
            <div class="qa-mini-box" style="margin-top:0;margin-bottom:10px;">
              <p><strong>【条件】</strong>ジュースの原液が 200 mL あり、原液 20 mL に対して水 80 mL の割合で混ぜてジュースを作ります。使う原液を <span class="math-var">x</span> mL、混ぜる水を <span class="math-var">y</span> mL とします。</p>
            </div>
            <p class="q-lead">(3) ② <span class="math-expr"><i>y</i> = <i>a</i><i>x</i></span> の比例定数 <span class="math-var">a</span> の値を求めなさい。</p>
          `,
          placeholder: '例：4（または a = 4）',
          hint: '比例定数 a の値を入力しよう',
          answer: '4',
          acceptableAnswers: ['4', 'a=4', 'a = 4'],
          correctDisplay: '4（a = 4）',
          explanationHtml: '原液 20 mL に対して水 80 mL なので、原液 1 mL あたり水 <span class="math-expr">80 &divide; 20 = 4</span> mL。よって比例定数 <span class="math-expr"><i>a</i> = 4</span> です。'
        },
        {
          id: 'pred_math_12',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'choice',
          category: '作図の性質（大問5対策）',
          promptHtml: `
            <p class="q-lead">△ABC において、2点 B、C をそれぞれ中心として等しい半径の円をかき、その2つの交点を通る直線をひきました。この直線と辺 AC の交点を P とするとき、どんな三角形でも<strong>必ず成り立つことがら</strong>を1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr">AP = CP</span>' },
            { label: 'イ', html: '<span class="math-expr">BP = CP</span>' },
            { label: 'ウ', html: '<span class="math-expr">&ang;ABP = &ang;CBP</span>' },
            { label: 'エ', html: '<span class="math-expr">BP &perp; AC</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：BP = CP',
          explanationHtml: '作図した直線は「線分 BC の垂直二等分線」であり、その上の点は2点 B、C からの距離が等しいため <span class="math-expr">BP = CP</span>。'
        },
        {
          id: 'pred_math_13',
          isPredicted: true,
          stageId: 'math',
          stageName: '数学の部屋',
          type: 'descriptive',
          category: '反比例の活用・記述（大問8対策）',
          promptHtml: `
            <p class="q-lead">同じ量の水を、四角柱の容器 P に入れたところ水位が <strong>40 cm</strong> になりました。この水をすべて五角柱の容器 Q に移したところ、水位は <strong>10 cm</strong> になりました。(容器の底面積) = (水の体積) &divide; (水位) の関係をもとに、容器 Q の底面積は容器 P の底面積の何倍かを下の<strong>ア・イ</strong>から選び、その理由を説明しなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="math-expr"><span class="frac"><span class="num">1</span><span class="den">4</span></span> 倍</span>' },
            { label: 'イ', html: '<span class="math-expr">4 倍</span>' }
          ],
          correctIndex: 1,
          placeholder: '理由を説明しよう（例：底面積は水位に反比例し、水位が1/4倍になったので底面積は4倍になる）',
          hint: 'まずア・イから1つ選び、理由を入力して「決定！」を押そう',
          answer: 'イ',
          keywordMode: 'all',
          keywordGroups: [
            ['反比例'],
            ['1/4', '4分の1', '四分の1', '四分の一'],
            ['4倍']
          ],
          correctDisplay: 'イ（4 倍）',
          sampleAnswer: '水の体積が一定なので、容器の底面積は水位に反比例する。容器 Q の水位は容器 P の水位の 1/4 倍になったため、容器 Q の底面積は容器 P の底面積の 4 倍である。',
          explanationHtml: '水の体積が一定なので、容器の底面積は水位に<strong>反比例</strong>する。容器 Q の水位は容器 P の水位の <strong>1/4 倍</strong>になったため、容器 Q の底面積は容器 P の底面積の <strong>4 倍</strong>である。'
        }
      ]
    },
    {
      id: 'english',
      order: 2,
      name: '英語の部屋',
      shortName: '英語',
      subtitle: '文法・会話表現・疑問詞・Eメール長文読解',
      roomLabel: '1-B LL教室',
      keyName: 'オレンジの脱出の鍵',
      icon: '🔤',
      theme: 'english',
      description: 'ネイティブの会話やEメールを読み解き、オレンジの鍵をゲットしよう！',
      questions: [
        {
          id: 'eng_base_01',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '代名詞（目的格）',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">I'm busy now. Please help <span class="blank-slot">( &nbsp;&nbsp; )</span>.</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Sure.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">I</span>' },
            { label: 'イ', html: '<span class="en-choice">my</span>' },
            { label: 'ウ', html: '<span class="en-choice">me</span>' },
            { label: 'エ', html: '<span class="en-choice">he</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：me',
          explanationHtml: '動詞 <strong>help</strong> の後ろに置いて「私を（手伝って）」と表すため、目的格の <strong>me</strong> を使います。'
        },
        {
          id: 'eng_base_02',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '助動詞 can の応答',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">Can your brother make cakes?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">No, he <span class="blank-slot">( &nbsp;&nbsp; )</span>.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">can\'t</span>' },
            { label: 'イ', html: '<span class="en-choice">don\'t</span>' },
            { label: 'ウ', html: '<span class="en-choice">am not</span>' },
            { label: 'エ', html: '<span class="en-choice">do</span>' }
          ],
          correctIndex: 0,
          correctDisplay: "ア：can't",
          explanationHtml: '<strong>Can ~?</strong> でたずねられたときは、<strong>can</strong> を使って答えます。否定なので <strong>No, he can\'t.</strong> が正解です。'
        },
        {
          id: 'eng_base_03',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '三人称単数現在形',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">Do you play tennis with her?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Yes. She <span class="blank-slot">( &nbsp;&nbsp; )</span> it, and I sometimes play it with her.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">don\'t play</span>' },
            { label: 'イ', html: '<span class="en-choice">play</span>' },
            { label: 'ウ', html: '<span class="en-choice">like</span>' },
            { label: 'エ', html: '<span class="en-choice">likes</span>' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：likes',
          explanationHtml: '主語が <strong>She</strong>（三人称・単数）で現在の習慣や好みを表しているため、動詞に s をつけた <strong>likes</strong> が正解です。'
        },
        {
          id: 'eng_base_04',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '場所をたずねる疑問文',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語句を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">Excuse me. <span class="blank-slot">( &nbsp;&nbsp; )</span> the library?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">It's near the station.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">When is</span>' },
            { label: 'イ', html: '<span class="en-choice">Where is</span>' },
            { label: 'ウ', html: '<span class="en-choice">Are they</span>' },
            { label: 'エ', html: '<span class="en-choice">Who is</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：Where is',
          explanationHtml: '返事が「駅の近くです（It\'s near the station.）」と場所を答えているため、場所をたずねる <strong>Where is ~?</strong> を選びます。'
        },
        {
          id: 'eng_01',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '一般動詞の疑問文',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text"><span class="blank-slot">( &nbsp;&nbsp; )</span> your brother like math?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Yes. He studies it every day.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Do</span>' },
            { label: 'イ', html: '<span class="en-choice">Does</span>' },
            { label: 'ウ', html: '<span class="en-choice">Am</span>' },
            { label: 'エ', html: '<span class="en-choice">Is</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：Does',
          explanationHtml: '主語 <strong>your brother</strong> は三人称単数で、動詞が一般動詞 <strong>like</strong> なので <strong>Does</strong> を使います。'
        },
        {
          id: 'eng_02',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '代名詞',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語句を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">Do you have sisters?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Yes. I have two sisters. <span class="blank-slot">( &nbsp;&nbsp; )</span> high school students.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">I am</span>' },
            { label: 'イ', html: '<span class="en-choice">She is</span>' },
            { label: 'ウ', html: '<span class="en-choice">It is</span>' },
            { label: 'エ', html: '<span class="en-choice">They are</span>' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：They are',
          explanationHtml: '<strong>two sisters</strong>（2人の姉妹・複数）を指すので <strong>They are</strong> を使います。'
        },
        {
          id: 'eng_03',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '疑問詞',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語句を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">Oh, he can play the piano well! <span class="blank-slot">( &nbsp;&nbsp; )</span>?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">He is my brother.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Can you play the piano</span>' },
            { label: 'イ', html: '<span class="en-choice">Do you like music</span>' },
            { label: 'ウ', html: '<span class="en-choice">Who is he</span>' },
            { label: 'エ', html: '<span class="en-choice">Is it in the school</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：Who is he',
          explanationHtml: '答えが「彼は私の兄（弟）です」なので、「彼はだれですか（<strong>Who is he?</strong>）」が適切です。'
        },
        {
          id: 'eng_04',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '否定の命令文',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語句を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">Excuse me. <span class="blank-slot">( &nbsp;&nbsp; )</span> play baseball in this park, please.</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Oh, I see.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Don\'t</span>' },
            { label: 'イ', html: '<span class="en-choice">Doesn\'t</span>' },
            { label: 'ウ', html: '<span class="en-choice">Are not</span>' },
            { label: 'エ', html: '<span class="en-choice">Is she</span>' }
          ],
          correctIndex: 0,
          correctDisplay: "ア：Don't",
          explanationHtml: '「〜しないでください」という禁止の命令文は <strong>Don\'t + 動詞の原形</strong> で表します。'
        },
        {
          id: 'eng_05',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '疑問詞 Where',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した語句を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text"><span class="blank-slot">( &nbsp;&nbsp; )</span> Kumi swim every Friday?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">In Kita Swimming Pool.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">How many students does</span>' },
            { label: 'イ', html: '<span class="en-choice">What time is</span>' },
            { label: 'ウ', html: '<span class="en-choice">Which is</span>' },
            { label: 'エ', html: '<span class="en-choice">Where does</span>' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：Where does',
          explanationHtml: '答えが場所（北スイミングプールで）なので、<strong>Where does</strong> を選びます。'
        },
        {
          id: 'eng_06',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '長文読解（会話）',
          promptHtml: `
            <p class="q-lead">会話文のメモを読んで、次の質問に答えなさい。</p>
            <div class="reading-box">
              <div class="reading-tag">📝 会話のメモ</div>
              <p class="en-passage" style="font-family:var(--font-main);">Ayakaは朝6時に起き、6時15分に犬の散歩をし、7時に朝食を食べたあと妹（姉）と登校します。</p>
            </div>
            <div class="qa-mini-box">
              <p><strong>【質問】</strong><span class="en-text">What does Ayaka usually do before breakfast?</span></p>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">She reads a book about dogs.</span>' },
            { label: 'イ', html: '<span class="en-choice">She cooks breakfast with John.</span>' },
            { label: 'ウ', html: '<span class="en-choice">She takes her dog for a walk.</span>' },
            { label: 'エ', html: '<span class="en-choice">She goes to school.</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：She takes her dog for a walk.',
          explanationHtml: '朝食（7:00）の前（6:15）に犬を散歩に連れて行く（<strong>take my dog for a walk</strong>）と述べています。'
        },
        {
          id: 'eng_07',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '長文読解（会話）',
          promptHtml: `
            <p class="q-lead">JohnとAyakaの会話文の内容と<strong>合うもの</strong>を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">Ay</span><span class="en-text">I sometimes cook miso soup for my family.</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">Jo</span><span class="en-text">I want to cook miso soup for my host family.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">John gets up at 6:30.</span>' },
            { label: 'イ', html: '<span class="en-choice">Ayaka takes her dog for a walk with her sister after school.</span>' },
            { label: 'ウ', html: '<span class="en-choice">John wants to cook miso soup for Ayaka.</span>' },
            { label: 'エ', html: '<span class="en-choice">Ayaka sometimes cooks miso soup for her family.</span>' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：Ayaka sometimes cooks miso soup for her family.',
          explanationHtml: 'Ayakaは「ときどき家族のためにみそ汁を作る」と述べています。'
        },
        {
          id: 'eng_08',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english',
          category: '長文読解（Eメール）',
          promptHtml: `
            <p class="q-lead">次の英文を読んで、質問の答えの（　）に入る英単語を<strong>1語</strong>で入力しなさい。</p>
            <div class="reading-box">
              <div class="reading-tag">📖 英文</div>
              <p class="en-passage">In my school, students have an event about books in March every year. In the event, students dress up as characters in books. This year, I dress up as an astronaut in the event.</p>
            </div>
            <div class="qa-mini-box">
              <p><strong>【質問】</strong><span class="en-text">This year, what does Carol do in the event about books in her school?</span></p>
              <p><strong>【答え】</strong><span class="en-text">She dresses up as an <span class="blank-slot">( &nbsp;&nbsp; )</span>.</span></p>
            </div>
          `,
          placeholder: '英単語を1語で入力',
          hint: '本文から当てはまる英単語を1語抜き出して入力しよう（大文字・小文字は区別しないよ）',
          answer: 'astronaut',
          correctDisplay: 'astronaut',
          explanationHtml: '本文に "<strong>This year, I dress up as an astronaut in the event.</strong>"（今年、私はそのイベントで宇宙飛行士の仮装をします）とあります。'
        },
        {
          id: 'eng_09',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '長文読解（Eメール）',
          promptHtml: `
            <p class="q-lead">HarukoのEメールの内容と<strong>合うもの</strong>を選びなさい。</p>
            <div class="reading-box">
              <div class="reading-tag">✉️ Haruko の Eメール</div>
              <p class="en-passage">In my school, students have a drama festival in February every year. This year, my classmates and I perform a drama of a fairy tale. I play a rabbit in the drama.</p>
            </div>
          `,
          choices: [
            { label: 'ア', html: 'ハルコの学校では、毎年3月に演劇祭がある。' },
            { label: 'イ', html: 'ハルコは今年、演劇祭の劇でうさぎの役を演じる。' },
            { label: 'ウ', html: 'キャロルは、2月に同級生とおとぎ話の劇を上演する。' },
            { label: 'エ', html: 'キャロルはハルコに、演劇祭の前にメールを送ってほしいと伝えている。' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：ハルコは今年、演劇祭の劇でうさぎの役を演じる。',
          explanationHtml: '<strong>I play a rabbit in the drama.</strong>（私は劇でうさぎの役を演じます）と一致します。'
        },
        {
          id: 'eng_10',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '会話表現',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した文を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">Ma</span><span class="en-text">I play sports in my school gym, too. <span class="blank-slot">( &nbsp;&nbsp; )</span></span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">Ry</span><span class="en-text">I play volleyball.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Yes, they are.</span>' },
            { label: 'イ', html: '<span class="en-choice">Yes, you can.</span>' },
            { label: 'ウ', html: '<span class="en-choice">When do you have the chorus contest?</span>' },
            { label: 'エ', html: '<span class="en-choice">Where do you use it?</span>' },
            { label: 'オ', html: '<span class="en-choice">What sport do you play?</span>' },
            { label: 'カ', html: '<span class="en-choice">Do you have school events?</span>' }
          ],
          correctIndex: 4,
          correctDisplay: 'オ：What sport do you play?',
          explanationHtml: '「バレーボールをします」と答えているので、「何のスポーツをしますか？（<strong>What sport do you play?</strong>）」が適切です。'
        },
        {
          id: 'eng_11',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '助動詞 can の応答',
          promptHtml: `
            <p class="q-lead">次の会話の（　）に入る最も適した文を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">Ry</span><span class="en-text">Can I practice it in your school gym?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">Ma</span><span class="en-text"><span class="blank-slot">( &nbsp;&nbsp; )</span> You can practice it in the volleyball club.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Yes, they are.</span>' },
            { label: 'イ', html: '<span class="en-choice">Yes, you can.</span>' },
            { label: 'ウ', html: '<span class="en-choice">When do you have the chorus contest?</span>' },
            { label: 'エ', html: '<span class="en-choice">Where do you use it?</span>' },
            { label: 'オ', html: '<span class="en-choice">What sport do you play?</span>' },
            { label: 'カ', html: '<span class="en-choice">Do you have school events?</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：Yes, you can.',
          explanationHtml: '<strong>Can I ~?</strong> に対して許可する返答なので <strong>Yes, you can.</strong> が正解です。'
        },
        {
          id: 'eng_12',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english_sentence',
          category: '疑問文への応答',
          promptHtml: `
            <p class="q-lead">Ryanは「<span class="en-text">I want to join the volleyball club in your school.</span>」と言っています。次の質問に<strong>3語の英語</strong>で答えなさい。（符号は語数に含まない）</p>
            <div class="qa-mini-box">
              <p><strong>【質問】</strong><span class="en-text">Does he want to join the volleyball club in Maki's school?</span></p>
            </div>
          `,
          placeholder: '例：Yes, he does.',
          hint: '英語3語で答えよう（大文字・小文字や末尾ピリオドのゆれは自動で吸収するよ）',
          answer: 'Yes, he does.',
          acceptableAnswers: ['Yes, he does.', 'Yes, he does', 'Yes he does.', 'Yes he does'],
          correctDisplay: 'Yes, he does.',
          explanationHtml: '<strong>Does he ~?</strong> で聞かれているので <strong>Yes, he does.</strong> と答えます。'
        },
        {
          id: 'eng_13',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '日付・曜日',
          promptHtml: `
            <p class="q-lead">Eメールの日付 <span class="math-expr highlight-expr" style="font-family:'Segoe UI',sans-serif;">Thursday, November 6</span> が表す月日と曜日を選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '10月6日木曜日' },
            { label: 'イ', html: '10月8日土曜日' },
            { label: 'ウ', html: '11月6日木曜日' },
            { label: 'エ', html: '11月8日土曜日' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：11月6日木曜日',
          explanationHtml: '<strong>November</strong> は11月、<strong>Thursday</strong> は木曜日です。'
        },
        {
          id: 'eng_14',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '一般動詞の現在形',
          promptHtml: `
            <p class="q-lead">次の英文の（　）に入る最も適した語を選びなさい。</p>
            <div class="reading-box">
              <p class="en-passage">My friend and I sometimes <span class="blank-slot">( &nbsp;&nbsp; )</span> badminton there.</p>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">play</span>' },
            { label: 'イ', html: '<span class="en-choice">plays</span>' },
            { label: 'ウ', html: '<span class="en-choice">am</span>' },
            { label: 'エ', html: '<span class="en-choice">is</span>' }
          ],
          correctIndex: 0,
          correctDisplay: 'ア：play',
          explanationHtml: '主語が <strong>My friend and I</strong>（複数）なので、動詞に s はつけず原形の <strong>play</strong> を使います。'
        },
        {
          id: 'eng_15',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '長文読解（Eメール）',
          promptHtml: `
            <p class="q-lead">次の英文を読んで、質問に答えなさい。</p>
            <div class="reading-box">
              <div class="reading-tag">📖 英文</div>
              <p class="en-passage">We can enjoy concerts at a big hall in Osaka Castle Park.</p>
            </div>
            <div class="qa-mini-box">
              <p><strong>【質問】</strong><span class="en-text">What can people enjoy at a big hall in Osaka Castle Park?</span></p>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">a great view from a castle</span>' },
            { label: 'イ', html: '<span class="en-choice">concerts</span>' },
            { label: 'ウ', html: '<span class="en-choice">nature</span>' },
            { label: 'エ', html: '<span class="en-choice">swimming</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：concerts',
          explanationHtml: '<strong>a big hall</strong> で楽しめるのは <strong>concerts</strong>（コンサート）です。'
        },
        {
          id: 'eng_16',
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english_sentence',
          category: '長文読解（Eメール）',
          promptHtml: `
            <p class="q-lead">次の英文から、（　）に入る語句を<strong>英語4語</strong>で抜き出しなさい。</p>
            <div class="reading-box">
              <div class="reading-tag">📖 英文</div>
              <p class="en-passage">Please tell me about famous lakes in Japan in your next e-mail.</p>
            </div>
            <div class="qa-mini-box">
              <p><strong>【答え】</strong><span class="en-text">Judy wants to know about <span class="blank-slot">( &nbsp;&nbsp; )</span>.</span></p>
            </div>
          `,
          placeholder: '英語4語で入力',
          hint: '本文から当てはまる英語4語をそのまま抜き出して入力しよう',
          answer: 'famous lakes in Japan',
          acceptableAnswers: ['famous lakes in Japan', 'famous lakes in Japan.'],
          correctDisplay: 'famous lakes in Japan',
          explanationHtml: '<strong>tell me about</strong> に続く <strong>famous lakes in Japan</strong>（日本の有名な湖）が4語です。'
        },
        /* ==================== 次回予想問題（英語 14問） ==================== */
        {
          id: 'pred_eng_01_1',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '会話空所補充（大問5対策）',
          promptHtml: `
            <p class="q-lead">(1) 次の会話の（　）に入る最も適した語を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text">Look at that boy. Do you know <span class="blank-slot">( &nbsp;&nbsp; )</span>?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Yes. He is my classmate, Ken.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">he</span>' },
            { label: 'イ', html: '<span class="en-choice">his</span>' },
            { label: 'ウ', html: '<span class="en-choice">him</span>' },
            { label: 'エ', html: '<span class="en-choice">they</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：him',
          explanationHtml: '動詞 <strong>know</strong> の後ろ（目的語）なので目的格の <strong>him</strong>。'
        },
        {
          id: 'pred_eng_01_2',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '会話空所補充（大問5対策）',
          promptHtml: `
            <p class="q-lead">(2) 次の会話の（　）に入る最も適した語を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text"><span class="blank-slot">( &nbsp;&nbsp; )</span> your sister play the guitar?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Yes, she plays it very well.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Do</span>' },
            { label: 'イ', html: '<span class="en-choice">Does</span>' },
            { label: 'ウ', html: '<span class="en-choice">Is</span>' },
            { label: 'エ', html: '<span class="en-choice">Are</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：Does',
          explanationHtml: '主語 <strong>your sister</strong> が三人称単数＋一般動詞 <strong>play</strong> なので <strong>Does</strong>。'
        },
        {
          id: 'pred_eng_01_3',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '会話空所補充（大問5対策）',
          promptHtml: `
            <p class="q-lead">(3) 次の会話の（　）に入る最も適した語句を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text"><span class="blank-slot">( &nbsp;&nbsp; )</span> do you get up every morning?</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">At six thirty.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Where</span>' },
            { label: 'イ', html: '<span class="en-choice">Who</span>' },
            { label: 'ウ', html: '<span class="en-choice">What time</span>' },
            { label: 'エ', html: '<span class="en-choice">How many</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：What time',
          explanationHtml: '返答が時刻（<strong>At six thirty.</strong>）なので時刻を尋ねる <strong>What time</strong>。'
        },
        {
          id: 'pred_eng_01_4',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: '会話空所補充（大問5対策）',
          promptHtml: `
            <p class="q-lead">(4) 次の会話の（　）に入る最も適した語句を選びなさい。</p>
            <div class="dialogue-box">
              <div class="dialogue-line"><span class="speaker speaker-a">A</span><span class="en-text"><span class="blank-slot">( &nbsp;&nbsp; )</span> run in the hallway, please.</span></div>
              <div class="dialogue-line"><span class="speaker speaker-b">B</span><span class="en-text">Oh, I'm sorry.</span></div>
            </div>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Don\'t</span>' },
            { label: 'イ', html: '<span class="en-choice">Doesn\'t</span>' },
            { label: 'ウ', html: '<span class="en-choice">Aren\'t</span>' },
            { label: 'エ', html: '<span class="en-choice">Isn\'t</span>' }
          ],
          correctIndex: 0,
          correctDisplay: "ア：Don't",
          explanationHtml: '「〜しないでください」は <strong>Don\'t ＋動詞の原形</strong>。'
        },
        {
          id: 'pred_eng_02',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: 'Eメールの日付・曜日（大問9対策）',
          promptHtml: `
            <p class="q-lead">Eメールの送信日時 <span class="math-expr highlight-expr" style="font-family:'Segoe UI',sans-serif;">Tuesday, October 14</span> が表す月日と曜日を選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '10月14日火曜日' },
            { label: 'イ', html: '10月14日木曜日' },
            { label: 'ウ', html: '11月14日火曜日' },
            { label: 'エ', html: '11月14日木曜日' }
          ],
          correctIndex: 0,
          correctDisplay: 'ア：10月14日火曜日',
          explanationHtml: '<strong>October</strong>＝10月、<strong>Tuesday</strong>＝火曜日。Tuesday（火）と Thursday（木）の混同を狙う選択肢が定番。'
        },
        {
          id: 'pred_eng_03',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english_sentence',
          category: '3語での応答記述（大問8対策）',
          promptHtml: `
            <div class="reading-box" style="margin-top:0;margin-bottom:8px;">
              <div class="reading-tag">📝 設定</div>
              <p class="en-passage">Ken does not like winter, because it is very cold.</p>
            </div>
            <p class="q-lead">次の英文に対する答えを、<strong>3語の英語</strong>で書きなさい（コンマ・ピリオドは語数に含まない）。</p>
            <div class="qa-mini-box">
              <p><strong>【質問】</strong><span class="en-text">Does Ken like winter?</span></p>
            </div>
          `,
          placeholder: "例：No, he doesn't.",
          hint: '英語3語で答えよう（大文字・小文字やピリオド有無のゆれは自動吸収するよ）',
          answer: "No, he doesn't.",
          acceptableAnswers: ["No, he doesn't.", "No, he doesn't", "No he doesn't.", "No he doesn't"],
          correctDisplay: "No, he doesn't.",
          explanationHtml: '主語 Ken を代名詞 <strong>he</strong> に置き換え、否定の応答 <strong>No, he doesn\'t.</strong> とする。'
        },
        {
          id: 'pred_eng_04_1',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english_sentence',
          category: '英作文・空所補充（大問6・大問7対策）',
          promptHtml: `
            <p class="q-lead">日本文に合う英文になるように、（　）に入る英語3語を入力しなさい。</p>
            <div class="qa-mini-box">
              <p><strong>(1) これは誰のかばんですか。</strong></p>
              <p><span class="en-text"><span class="blank-slot">( &nbsp; )</span> <span class="blank-slot">( &nbsp; )</span> <span class="blank-slot">( &nbsp; )</span> this?</span></p>
            </div>
          `,
          placeholder: '英語3語をスペース区切りで入力',
          hint: '空欄3つに入る英語をスペースで区切って入力しよう',
          answer: 'Whose bag is',
          acceptableAnswers: ['Whose bag is'],
          correctDisplay: 'Whose bag is',
          explanationHtml: '「誰の〜」は <strong>Whose ＋ 名詞</strong> の語順。'
        },
        {
          id: 'pred_eng_04_2',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english_sentence',
          category: '英作文・空所補充（大問6・大問7対策）',
          promptHtml: `
            <p class="q-lead">日本文に合う英文になるように、（　）に入る英語3語を入力しなさい。</p>
            <div class="qa-mini-box">
              <p><strong>(2) ケンは料理が得意です。</strong></p>
              <p><span class="en-text">Ken <span class="blank-slot">( &nbsp; )</span> <span class="blank-slot">( &nbsp; )</span> <span class="blank-slot">( &nbsp; )</span> cooking.</span></p>
            </div>
          `,
          placeholder: '英語3語をスペース区切りで入力',
          hint: '空欄3つに入る英語をスペースで区切って入力しよう',
          answer: 'is good at',
          acceptableAnswers: ['is good at'],
          correctDisplay: 'is good at',
          explanationHtml: '「〜が得意である」は <strong>be good at ~</strong>。主語が Ken なので <strong>is</strong> にする。'
        },
        {
          id: 'pred_eng_04_3',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english_sentence',
          category: '英作文・空所補充（大問6・大問7対策）',
          promptHtml: `
            <p class="q-lead">日本文に合う英文になるように、（　）に入る英語3語を入力しなさい。</p>
            <div class="qa-mini-box">
              <p><strong>(3) ここで写真を撮らないでください。</strong></p>
              <p><span class="en-text"><span class="blank-slot">( &nbsp; )</span> <span class="blank-slot">( &nbsp; )</span> <span class="blank-slot">( &nbsp; )</span> here.</span></p>
            </div>
          `,
          placeholder: '英語3語をスペース区切りで入力',
          hint: '空欄3つに入る英語をスペースで区切って入力しよう',
          answer: "Don't take pictures",
          acceptableAnswers: ["Don't take pictures", "Don't take photos"],
          correctDisplay: "Don't take pictures（または Don't take photos）",
          explanationHtml: '否定の命令文 <strong>Don\'t ＋ 動詞の原形</strong>。複数形（<strong>pictures / photos</strong>）に注意。'
        },
        {
          id: 'pred_eng_05_1a',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english',
          category: 'スピーチ読解・1語抜き出し（大問9対策）',
          promptHtml: `
            <div class="reading-box" style="margin-top:0;margin-bottom:8px;">
              <div class="reading-tag">🎤 スピーチ</div>
              <p class="en-passage">Hello, everyone. I am from Canada. In my junior high school in Canada, students study many subjects like math, science, and French. About 800 students go to my school. After school, many students enjoy sports. Ice hockey and soccer are very popular in my school.</p>
            </div>
            <p class="q-lead">(1)-A 次のまとめ文の（ A ）に入る語を、【スピーチ】中から<strong>英語1語</strong>で抜き出しなさい。</p>
            <div class="qa-mini-box">
              <p><span class="en-text">About 800 students study in her school, and they study subjects like math, science, and <span class="blank-slot">( A )</span>.</span></p>
            </div>
          `,
          placeholder: '英単語を1語で入力',
          hint: 'スピーチ本文から当てはまる英語1語を入力しよう',
          answer: 'French',
          acceptableAnswers: ['French', 'french'],
          correctDisplay: 'French',
          explanationHtml: '本文の "<strong>students study many subjects like math, science, and French.</strong>" から抜き出します。'
        },
        {
          id: 'pred_eng_05_1b',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english',
          category: 'スピーチ読解・1語抜き出し（大問9対策）',
          promptHtml: `
            <div class="reading-box" style="margin-top:0;margin-bottom:8px;">
              <div class="reading-tag">🎤 スピーチ</div>
              <p class="en-passage">Hello, everyone. I am from Canada. In my junior high school in Canada, students study many subjects like math, science, and French. About 800 students go to my school. After school, many students enjoy sports. Ice hockey and soccer are very popular in my school.</p>
            </div>
            <p class="q-lead">(1)-B 次のまとめ文の（ B ）に入る語を、【スピーチ】中から<strong>英語1語</strong>で抜き出しなさい。</p>
            <div class="qa-mini-box">
              <p><span class="en-text">Ice hockey and <span class="blank-slot">( B )</span> are popular sports in her school.</span></p>
            </div>
          `,
          placeholder: '英単語を1語で入力',
          hint: 'スピーチ本文から当てはまる英語1語を入力しよう',
          answer: 'soccer',
          acceptableAnswers: ['soccer'],
          correctDisplay: 'soccer',
          explanationHtml: '本文の "<strong>Ice hockey and soccer are very popular in my school.</strong>" から抜き出します。'
        },
        {
          id: 'pred_eng_05_2',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: 'スピーチ読解・内容一致（大問9対策）',
          promptHtml: `
            <div class="reading-box" style="margin-top:0;margin-bottom:8px;">
              <div class="reading-tag">🎤 スピーチ</div>
              <p class="en-passage">Hello, everyone. I am from Canada. In my junior high school in Canada, students study many subjects like math, science, and French. About 800 students go to my school. After school, many students enjoy sports. Ice hockey and soccer are very popular in my school.</p>
            </div>
            <p class="q-lead">(2) 本文の内容と<strong>合うもの</strong>を1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">She is from Australia.</span>' },
            { label: 'イ', html: '<span class="en-choice">About 800 teachers work in her school.</span>' },
            { label: 'ウ', html: '<span class="en-choice">Many students play sports after school.</span>' },
            { label: 'エ', html: '<span class="en-choice">Baseball is the most popular sport in her school.</span>' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：Many students play sports after school.',
          explanationHtml: '本文の "<strong>After school, many students enjoy sports.</strong>" と一致。'
        },
        {
          id: 'pred_eng_06_1',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'input',
          inputKind: 'english_sentence',
          category: 'Eメール読解・4語抜き出し（大問9対策）',
          promptHtml: `
            <div class="reading-box" style="margin-top:0;margin-bottom:8px;">
              <div class="reading-tag">✉️ Eメール</div>
              <p class="en-passage">Hi, Yuta. Thank you for your e-mail about Kyoto. I like old temples, so I want to visit Kyoto someday. In London, there are many nice museums. I often go to the British Museum on Sundays. In your next e-mail, please tell me about traditional food in Japan. Best, Emma</p>
            </div>
            <p class="q-lead">(1) 「エマが次のEメールでユウタに教えてほしいと言っていること」を表すように、（　）に入る語句を【Eメール】中から<strong>英語4語</strong>で抜き出しなさい。</p>
            <div class="qa-mini-box">
              <p><span class="en-text">Emma wants to know about <span class="blank-slot">( &nbsp;&nbsp;&nbsp; )</span>.</span></p>
            </div>
          `,
          placeholder: '英語4語で入力',
          hint: '本文から当てはまる英語4語をそのまま抜き出して入力しよう',
          answer: 'traditional food in Japan',
          acceptableAnswers: ['traditional food in Japan', 'traditional food in Japan.'],
          correctDisplay: 'traditional food in Japan',
          explanationHtml: '"<strong>please tell me about ~</strong>" の後ろの4語（<strong>traditional food in Japan</strong>）をそのまま抜き出す。'
        },
        {
          id: 'pred_eng_06_2',
          isPredicted: true,
          stageId: 'english',
          stageName: '英語の部屋',
          type: 'choice',
          category: 'Eメール読解・内容一致（大問9対策）',
          promptHtml: `
            <div class="reading-box" style="margin-top:0;margin-bottom:8px;">
              <div class="reading-tag">✉️ Eメール</div>
              <p class="en-passage">Hi, Yuta. Thank you for your e-mail about Kyoto. I like old temples, so I want to visit Kyoto someday. In London, there are many nice museums. I often go to the British Museum on Sundays. In your next e-mail, please tell me about traditional food in Japan. Best, Emma</p>
            </div>
            <p class="q-lead">(2) 本文の内容と<strong>合うもの</strong>を1つ選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '<span class="en-choice">Emma lives in Kyoto.</span>' },
            { label: 'イ', html: '<span class="en-choice">Emma often visits the British Museum on Sundays.</span>' },
            { label: 'ウ', html: '<span class="en-choice">Yuta wants to visit London someday.</span>' },
            { label: 'エ', html: '<span class="en-choice">Emma does not like old temples.</span>' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：Emma often visits the British Museum on Sundays.',
          explanationHtml: '"<strong>I often go to the British Museum on Sundays.</strong>" の go to が <strong>visits</strong> に言い換えられている。'
        }
      ]
    },
    {
      id: 'japanese',
      order: 3,
      name: '国語の部屋',
      shortName: '国語',
      subtitle: '漢字の読み書き・修飾語・接続語・文節・挨拶',
      roomLabel: '1-C 図書室',
      keyName: '緑の脱出の鍵',
      icon: '📖',
      theme: 'japanese',
      description: '図書室に残された言葉・文法・漢字の謎を解いて、緑の鍵を手に入れよう！',
      questions: [
        {
          id: 'jpn_01',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「マフラーを<span class="jp-bracket">【編】</span>む。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【編】の読みをひらがなで入力しよう（「あ」「あむ」どちらでもOK）',
          answer: 'あ',
          acceptableAnswers: ['あ', 'あむ'],
          correctDisplay: 'あ（あむ）',
          explanationHtml: '「<strong>編む（あむ）</strong>」と読みます。'
        },
        {
          id: 'jpn_02',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「情報を<span class="jp-bracket">【提供】</span>する。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【提供】の読みをひらがなで入力しよう',
          answer: 'ていきょう',
          correctDisplay: 'ていきょう',
          explanationHtml: '「<strong>提供（ていきょう）</strong>」と読みます。'
        },
        {
          id: 'jpn_03',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「倉庫に<span class="jp-bracket">【格納】</span>する。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【格納】の読みをひらがなで入力しよう',
          answer: 'かくのう',
          correctDisplay: 'かくのう',
          explanationHtml: '「<strong>格納（かくのう）</strong>」は倉庫などにきちんとしまいおさめることです。'
        },
        {
          id: 'jpn_04',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「イチョウの葉が<span class="jp-bracket">【チ】</span>る。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【チ】を漢字に直して入力しよう（「散」「散る」どちらでもOK）',
          answer: '散',
          acceptableAnswers: ['散', '散る'],
          correctDisplay: '散（散る）',
          explanationHtml: '「<strong>散る（ちる）</strong>」と書きます。'
        },
        {
          id: 'jpn_05',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「栄養が<span class="jp-bracket">【ホウフ】</span>な食べ物を調べる。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【ホウフ】を漢字2文字で入力しよう',
          answer: '豊富',
          correctDisplay: '豊富',
          explanationHtml: '「<strong>豊富</strong>」はたっぷりあって満ち足りている様子を表します。'
        },
        {
          id: 'jpn_06',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「道路を<span class="jp-bracket">【オウダン】</span>する。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【オウダン】を漢字2文字で入力しよう',
          answer: '横断',
          correctDisplay: '横断',
          explanationHtml: '「<strong>横断</strong>」は道や川などを横切って向こう側へ渡ることです。'
        },
        {
          id: 'jpn_07',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '修飾・被修飾',
          promptHtml: `
            <p class="q-lead">次の文中の「<strong>しっかりと</strong>」が修飾している部分として最も適しているものを選びなさい。</p>
            <div class="quote-box">「飛ばされないように <span class="jp-highlight">しっかりと</span> テントを 地面に 固定する。」</div>
          `,
          choices: [
            { label: 'ア', html: '飛ばされないように' },
            { label: 'イ', html: 'テントを' },
            { label: 'ウ', html: '地面に' },
            { label: 'エ', html: '固定する' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：固定する',
          explanationHtml: '「どのように固定するか」を説明しているので「<strong>固定する</strong>」を修飾しています。'
        },
        {
          id: 'jpn_08',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '時候の挨拶',
          promptHtml: `
            <p class="q-lead"><strong>10月13日</strong>に作成する案内文の書き出しとして最も適しているものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '春の訪れを感じさせる季節となりました' },
            { label: 'イ', html: '初夏のすがすがしい季節となりました' },
            { label: 'ウ', html: '秋風のさわやかな季節となりました' },
            { label: 'エ', html: '冬のひだまりがうれしい季節となりました' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：秋風のさわやかな季節となりました',
          explanationHtml: '10月は秋なので「<strong>秋風のさわやかな季節となりました</strong>」が適切です。'
        },
        {
          id: 'jpn_09',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '接続語',
          promptHtml: `
            <p class="q-lead">次の文の［　］に入る接続語として最も適しているものを選びなさい。</p>
            <div class="quote-box" style="text-align:left;font-size:1.02rem;">
              「竹里海岸をきれいな状態にするためには、まずたくさんあるごみを無くすことが大切だと考えました。<span class="blank-slot">［ &nbsp;&nbsp; ］</span>私たちは、クリーン活動を実施することにしました。」
            </div>
          `,
          choices: [
            { label: 'ア', html: 'けれども' },
            { label: 'イ', html: 'そこで' },
            { label: 'ウ', html: 'あるいは' },
            { label: 'エ', html: 'たとえば' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：そこで',
          explanationHtml: '前の文を理由として次の行動につなげる順接の接続語「<strong>そこで</strong>」が適切です。'
        },
        {
          id: 'jpn_10',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（令和7年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「<span class="jp-bracket">【巻末】</span>の資料を参考にする。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【巻末】の読みをひらがなで入力しよう',
          answer: 'かんまつ',
          correctDisplay: 'かんまつ',
          explanationHtml: '「<strong>巻末（かんまつ）</strong>」は書物の終わりの部分のことです。'
        },
        {
          id: 'jpn_11',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（令和7年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「生徒が司会を<span class="jp-bracket">【務】</span>める。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【務】の読みをひらがなで入力しよう（「つと」「つとめる」どちらでもOK）',
          answer: 'つと',
          acceptableAnswers: ['つと', 'つとめる'],
          correctDisplay: 'つと（つとめる）',
          explanationHtml: '「<strong>務める（つとめる）</strong>」と読みます。'
        },
        {
          id: 'jpn_12',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（令和7年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「飛行機を<span class="jp-bracket">【操縦】</span>する。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【操縦】の読みをひらがなで入力しよう',
          answer: 'そうじゅう',
          correctDisplay: 'そうじゅう',
          explanationHtml: '「<strong>操縦（そうじゅう）</strong>」と読みます。'
        },
        {
          id: 'jpn_13',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（令和7年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「<span class="jp-bracket">【クダ】</span>に水を通す。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【クダ】を漢字1文字で入力しよう',
          answer: '管',
          correctDisplay: '管',
          explanationHtml: '「<strong>管（くだ）</strong>」と書きます。'
        },
        {
          id: 'jpn_14',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（令和7年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「お菓子を<span class="jp-bracket">【キントウ】</span>に分ける。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【キントウ】を漢字2文字で入力しよう',
          answer: '均等',
          correctDisplay: '均等',
          explanationHtml: '「<strong>均等（きんとう）</strong>」は等しく同じであることです。'
        },
        {
          id: 'jpn_15',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（令和7年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「車で荷物を<span class="jp-bracket">【ユソウ】</span>する。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【ユソウ】を漢字2文字で入力しよう',
          answer: '輸送',
          correctDisplay: '輸送',
          explanationHtml: '「<strong>輸送（ゆそう）</strong>」は人や荷物を運ぶことです。'
        },
        {
          id: 'jpn_16',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '文の意味の読み取り',
          promptHtml: `
            <p class="q-lead">次の文と<strong>同じ意味</strong>を表している文として最も適しているものを選びなさい。</p>
            <div class="quote-box">「大きな馬が美しい草原をとても元気そうに走っている。」</div>
          `,
          choices: [
            { label: 'ア', html: '草原をとても美しい大きな馬が元気そうに走っている。' },
            { label: 'イ', html: '元気そうにとても美しい馬が大きな草原を走っている。' },
            { label: 'ウ', html: 'とても大きな草原を元気そうに美しい馬が走っている。' },
            { label: 'エ', html: '美しい草原をとても元気そうに大きな馬が走っている。' }
          ],
          correctIndex: 3,
          correctDisplay: 'エ：美しい草原をとても元気そうに大きな馬が走っている。',
          explanationHtml: '「大きな→馬」「美しい→草原」「とても→元気そうに」の修飾関係が同じなのは「<strong>エ</strong>」です。'
        },
        {
          id: 'jpn_17',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（令和6年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「<span class="jp-bracket">【幼】</span>いころの写真。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【幼】の読みをひらがなで入力しよう（「おさな」「おさない」どちらでもOK）',
          answer: 'おさな',
          acceptableAnswers: ['おさな', 'おさない'],
          correctDisplay: 'おさな（おさない）',
          explanationHtml: '「<strong>幼い（おさない）</strong>」と読みます。'
        },
        {
          id: 'jpn_18',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（令和6年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「チームの<span class="jp-bracket">【結束】</span>を強める。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【結束】の読みをひらがなで入力しよう',
          answer: 'けっそく',
          correctDisplay: 'けっそく',
          explanationHtml: '「<strong>結束（けっそく）</strong>」と読みます。'
        },
        {
          id: 'jpn_19',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（令和6年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内の漢字の読みを、<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">「出来事の<span class="jp-bracket">【背景】</span>をさぐる。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【背景】の読みをひらがなで入力しよう',
          answer: 'はいけい',
          correctDisplay: 'はいけい',
          explanationHtml: '「<strong>背景（はいけい）</strong>」と読みます。'
        },
        {
          id: 'jpn_20',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（令和6年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「入学を<span class="jp-bracket">【イワ】</span>う。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【イワ】を漢字に直して入力しよう（「祝」「祝う」どちらでもOK）',
          answer: '祝',
          acceptableAnswers: ['祝', '祝う'],
          correctDisplay: '祝（祝う）',
          explanationHtml: '「<strong>祝う（いわう）</strong>」と書きます。'
        },
        {
          id: 'jpn_21',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（令和6年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「美術館に展示された<span class="jp-bracket">【ハンガ】</span>の作品。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【ハンガ】を漢字2文字で入力しよう',
          answer: '版画',
          correctDisplay: '版画',
          explanationHtml: '「<strong>版画（はんが）</strong>」と書きます。'
        },
        {
          id: 'jpn_22',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（令和6年度）',
          promptHtml: `
            <p class="q-lead">次の文の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">「味がよいと<span class="jp-bracket">【ヒョウバン】</span>の店。」</div>
          `,
          placeholder: '漢字で入力',
          hint: '【ヒョウバン】を漢字2文字で入力しよう',
          answer: '評判',
          correctDisplay: '評判',
          explanationHtml: '「<strong>評判（ひょうばん）</strong>」と書きます。'
        },
        {
          id: 'jpn_23',
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '文節の区切り',
          promptHtml: `
            <p class="q-lead">次の文を<strong>正しく文節に区切ってあるもの</strong>を選びなさい。</p>
            <div class="quote-box">「まだ使えるえんぴつを捨ててしまうのはもったいない。」</div>
          `,
          choices: [
            { label: 'ア', html: 'まだ使えるえんぴつを ／ 捨ててしまうのは ／ もったいない。' },
            { label: 'イ', html: 'まだ使える ／ えんぴつを ／ 捨ててしまうのは ／ もったい ／ ない。' },
            { label: 'ウ', html: 'まだ ／ 使える ／ えんぴつを ／ 捨てて ／ しまうのは ／ もったいない。' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：まだ ／ 使える ／ えんぴつを ／ 捨てて ／ しまうのは ／ もったいない。',
          explanationHtml: '「ね」を入れて自然になる区切りが文節です。「まだね／使えるね／えんぴつをね／捨ててね／しまうのはね／もったいない。」となります。'
        },
        /* ==================== 次回予想問題（国語 20問） ==================== */
        {
          id: 'pred_jpn_01_1',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（大問一対策）',
          promptHtml: `
            <p class="q-lead">次の【　】内の漢字の読みを<strong>ひらがな</strong>で書きなさい。</p>
            <div class="quote-box">① 太陽が西に<span class="jp-bracket">【傾】</span>く。</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【傾】の読みをひらがなで入力しよう（「かたむ」「かたむく」どちらでもOK）',
          answer: 'かたむ',
          acceptableAnswers: ['かたむ', 'かたむく'],
          correctDisplay: 'かたむ（かたむく）',
          explanationHtml: '「<strong>傾（かたむ）く</strong>」は訓読みの動詞。'
        },
        {
          id: 'pred_jpn_01_2',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（大問一対策）',
          promptHtml: `
            <p class="q-lead">次の【　】内の漢字の読みを<strong>ひらがな</strong>で書きなさい。</p>
            <div class="quote-box">② 友人から本を<span class="jp-bracket">【推薦】</span>される。</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【推薦】の読みをひらがなで入力しよう',
          answer: 'すいせん',
          acceptableAnswers: ['すいせん'],
          correctDisplay: 'すいせん',
          explanationHtml: '「<strong>推薦（すいせん）</strong>」。'
        },
        {
          id: 'pred_jpn_01_3',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み（大問一対策）',
          promptHtml: `
            <p class="q-lead">次の【　】内の漢字の読みを<strong>ひらがな</strong>で書きなさい。</p>
            <div class="quote-box">③ 人工<span class="jp-bracket">【衛星】</span>を打ち上げる。</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【衛星】の読みをひらがなで入力しよう',
          answer: 'えいせい',
          acceptableAnswers: ['えいせい'],
          correctDisplay: 'えいせい',
          explanationHtml: '「<strong>衛星（えいせい）</strong>」。'
        },
        {
          id: 'pred_jpn_02_1',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">次の【　】内のカタカナを<strong>漢字</strong>に直しなさい。</p>
            <div class="quote-box">① <span class="jp-bracket">【ユタ】</span>かな自然に囲まれる。</div>
          `,
          placeholder: '漢字で入力',
          hint: '【ユタ】を漢字に直して入力しよう（「豊」「豊か」どちらでもOK）',
          answer: '豊',
          acceptableAnswers: ['豊', '豊か'],
          correctDisplay: '豊（豊か）',
          explanationHtml: '「<strong>豊（ゆた）か</strong>」。'
        },
        {
          id: 'pred_jpn_02_2',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">次の【　】内のカタカナを<strong>漢字</strong>に直しなさい。</p>
            <div class="quote-box">② 美術館で絵画を<span class="jp-bracket">【カンショウ】</span>する。</div>
          `,
          placeholder: '漢字で入力',
          hint: '【カンショウ】を漢字2文字で入力しよう',
          answer: '鑑賞',
          acceptableAnswers: ['鑑賞'],
          correctDisplay: '鑑賞',
          explanationHtml: '芸術作品などを味わう場合は「<strong>鑑賞</strong>」。同音異義語（観賞など）の使い分けに注意。'
        },
        {
          id: 'pred_jpn_02_3',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">次の【　】内のカタカナを<strong>漢字</strong>に直しなさい。</p>
            <div class="quote-box">③ 秋に米を<span class="jp-bracket">【シュウカク】</span>する。</div>
          `,
          placeholder: '漢字で入力',
          hint: '【シュウカク】を漢字2文字で入力しよう',
          answer: '収穫',
          acceptableAnswers: ['収穫'],
          correctDisplay: '収穫',
          explanationHtml: '農作物を刈り入れることは「<strong>収穫</strong>」。'
        },
        {
          id: 'pred_jpn_03',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '文法：主語と述語・文節（大問一 問4対策）',
          promptHtml: `
            <p class="q-lead">次の文の<strong>主語と述語の組み合わせ</strong>として最も適しているものを選びなさい。</p>
            <div class="quote-box" style="text-align:left;font-size:0.98rem;">
              「昨日、公園のベンチに座っていた青い服の少年が、大きな声で犬を呼んだ。」
            </div>
          `,
          choices: [
            { label: 'ア', html: '主語＝昨日 ／ 述語＝座っていた' },
            { label: 'イ', html: '主語＝少年が ／ 述語＝座っていた' },
            { label: 'ウ', html: '主語＝少年が ／ 述語＝呼んだ' },
            { label: 'エ', html: '主語＝犬を ／ 述語＝呼んだ' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：主語＝少年が ／ 述語＝呼んだ',
          explanationHtml: '文全体の骨格は「（だれが）<strong>少年が</strong> → （どうした）<strong>呼んだ</strong>」である。'
        },
        {
          id: 'pred_jpn_04',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '接続語（説明文対策）',
          promptHtml: `
            <p class="q-lead">次の文の［　］に入る最も適した<strong>接続語</strong>を選びなさい。</p>
            <div class="quote-box" style="text-align:left;font-size:0.98rem;">
              「植物は日光を受けて光合成を行う。<span class="blank-slot">［ &nbsp;&nbsp; ］</span>、日当たりの悪い場所では十分に成長できない。」
            </div>
          `,
          choices: [
            { label: 'ア', html: 'しかし' },
            { label: 'イ', html: 'したがって' },
            { label: 'ウ', html: 'あるいは' },
            { label: 'エ', html: 'たとえば' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：したがって',
          explanationHtml: '前の文を原因・根拠として結論を導く順接の「<strong>したがって</strong>」が適する。'
        },
        {
          id: 'pred_jpn_05_1',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '古文：現代仮名遣い（大問五対策）',
          promptHtml: `
            <p class="q-lead">次の文の【あはれ】を<strong>現代仮名遣い</strong>に直して、すべてひらがなで書きなさい。</p>
            <div class="quote-box">「人みな<span class="jp-bracket">【あはれ】</span>と思ふ。」</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '現代仮名遣いのひらがなで入力しよう',
          answer: 'あわれ',
          acceptableAnswers: ['あわれ'],
          correctDisplay: 'あわれ',
          explanationHtml: '語中の「は」は「<strong>わ</strong>」に直す（ハ行転呼音）。'
        },
        {
          id: 'pred_jpn_05_2',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '古文：現代仮名遣い（大問五対策）',
          promptHtml: `
            <p class="q-lead">次の文の【思ふ】を<strong>現代仮名遣い</strong>に直して、すべてひらがなで書きなさい。</p>
            <div class="quote-box">「人みなあはれと<span class="jp-bracket">【思ふ】</span>。」</div>
          `,
          placeholder: 'すべてひらがなで入力',
          hint: 'すべてひらがなで入力しよう',
          answer: 'おもう',
          acceptableAnswers: ['おもう'],
          correctDisplay: 'おもう',
          explanationHtml: '語尾の「ふ」は「<strong>う</strong>」に直す（ハ行転呼音）。'
        },
        {
          id: 'pred_jpn_06_1',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み・書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">【読み】次の【　】内の漢字の読みを<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">① 荷物を<span class="jp-bracket">【輸送】</span>する。</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【輸送】の読みをひらがなで入力しよう',
          answer: 'ゆそう',
          acceptableAnswers: ['ゆそう'],
          correctDisplay: 'ゆそう',
          explanationHtml: '「<strong>輸送（ゆそう）</strong>」。'
        },
        {
          id: 'pred_jpn_06_2',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み・書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">【読み】次の【　】内の漢字の読みを<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">② 自分の意見を<span class="jp-bracket">【主張】</span>する。</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【主張】の読みをひらがなで入力しよう',
          answer: 'しゅちょう',
          acceptableAnswers: ['しゅちょう'],
          correctDisplay: 'しゅちょう',
          explanationHtml: '「<strong>主張（しゅちょう）</strong>」。'
        },
        {
          id: 'pred_jpn_06_3',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'hiragana',
          category: '漢字の読み・書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">【読み】次の【　】内の漢字の読みを<strong>ひらがな</strong>で入力しなさい。</p>
            <div class="quote-box">③ 細心の注意を<span class="jp-bracket">【払】</span>う。</div>
          `,
          placeholder: 'ひらがなで入力',
          hint: '【払】の読みをひらがなで入力しよう（「はら」「はらう」どちらでもOK）',
          answer: 'はら',
          acceptableAnswers: ['はら', 'はらう'],
          correctDisplay: 'はら（はらう）',
          explanationHtml: '「<strong>払（はら）う</strong>」。'
        },
        {
          id: 'pred_jpn_06_4',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の読み・書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">【書き】次の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">① 計画を<span class="jp-bracket">【ジッコウ】</span>する。</div>
          `,
          placeholder: '漢字で入力',
          hint: '【ジッコウ】を漢字2文字で入力しよう',
          answer: '実行',
          acceptableAnswers: ['実行'],
          correctDisplay: '実行',
          explanationHtml: '「<strong>実行</strong>」。'
        },
        {
          id: 'pred_jpn_06_5',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の読み・書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">【書き】次の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">② 机の上を<span class="jp-bracket">【セイリ】</span>する。</div>
          `,
          placeholder: '漢字で入力',
          hint: '【セイリ】を漢字2文字で入力しよう',
          answer: '整理',
          acceptableAnswers: ['整理'],
          correctDisplay: '整理',
          explanationHtml: '「<strong>整理</strong>」。'
        },
        {
          id: 'pred_jpn_06_6',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'input',
          inputKind: 'kanji',
          category: '漢字の読み・書き（大問一対策）',
          promptHtml: `
            <p class="q-lead">【書き】次の【　】内のカタカナを<strong>漢字</strong>に直して入力しなさい。</p>
            <div class="quote-box">③ 季節が<span class="jp-bracket">【ウツ】</span>り変わる。</div>
          `,
          placeholder: '漢字で入力',
          hint: '【ウツ】を漢字に直して入力しよう（「移」「移り」どちらでもOK）',
          answer: '移',
          acceptableAnswers: ['移', '移り'],
          correctDisplay: '移（移り）',
          explanationHtml: '「<strong>移（うつ）り変わる</strong>」。送り仮名に注意。'
        },
        {
          id: 'pred_jpn_07',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '話し合いの発言意図（大問三対策）',
          promptHtml: `
            <div class="quote-box" style="text-align:left;font-size:0.92rem;margin-top:0;margin-bottom:10px;">
              文化祭のポスターのキャッチコピーを決める話し合いで、佐藤さんは次のように発言しました。<br>
              <strong>佐藤さん：</strong>「たしかに鈴木さんの案は、色使いが明るくて目を引くというよさがありますね。ただ、開催日時が一番大切な情報なので、文字をもっと大きくしたほうがいいと思います。」
            </div>
            <p class="q-lead">この発言の仕方として最も適しているものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '相手の意見を受け入れた上で、相手の意見を批判している。' },
            { label: 'イ', html: '自分の意見を主張した上で、自分の意見の問題点も認めている。' },
            { label: 'ウ', html: '相手の意見を受け入れた上で、自分の意見を主張している。' },
            { label: 'エ', html: '自分の意見を主張した上で、相手の意見の問題点を指摘している。' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：相手の意見を受け入れた上で、自分の意見を主張している。',
          explanationHtml: '「たしかに〜よさがありますね」で受け入れ、「ただ、〜したほうがいいと思います」で自分の意見を主張している。'
        },
        {
          id: 'pred_jpn_08',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '司会の役割（大問三対策）',
          promptHtml: `
            <p class="q-lead">次のア〜エのうち、話し合いの司会が果たすべき役割として<strong>適していないもの</strong>を選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '話し合いの最初に、何について話し合うのか目的を確認する。' },
            { label: 'イ', html: '参加者の発言が目的からそれたとき、元の話題に戻そうとする。' },
            { label: 'ウ', html: '自分の意見に賛成する人だけを優先して指名し、早く結論を出す。' },
            { label: 'エ', html: '多くの人が話し合いに参加できるよう、発言の少ない人にうながす。' }
          ],
          correctIndex: 2,
          correctDisplay: 'ウ：自分の意見に賛成する人だけを優先して指名し、早く結論を出す。',
          explanationHtml: '司会は中立の立場で多様な意見を引き出す役割を担うため、自分の意見に賛成する人だけを優先するのは不適切。'
        },
        {
          id: 'pred_jpn_09',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'choice',
          category: '報告文の推敲（大問四対策）',
          promptHtml: `
            <div class="quote-box" style="text-align:left;font-size:0.9rem;margin-top:0;margin-bottom:10px;">
              ある生徒は「発酵食品のひみつ」という報告文の下書きを見直し、文中の（あ）の部分に次の1文を書き加えることにしました。<br>
              <strong>【下書き】</strong>日本には昔からたくさんの発酵食品があり、私たちの食生活を支えています。（あ）これらの食品は、微生物の働きによってうま味が増したり、保存性が高まったりします。<br>
              <strong>【書き加える文】</strong>「たとえば、みそ・しょうゆ・納豆・漬物などがある。」
            </div>
            <p class="q-lead">この文を書き加えた理由として最も適しているものを選びなさい。</p>
          `,
          choices: [
            { label: 'ア', html: '発酵食品をどのようにして作るのかがわからないから。' },
            { label: 'イ', html: '発酵食品に具体的にどのようなものがあるのかがわからないから。' },
            { label: 'ウ', html: '微生物がどのようにして食品を保存するのかがわからないから。' },
            { label: 'エ', html: '昔からなぜ発酵食品が食べられてきたのかがわからないから。' }
          ],
          correctIndex: 1,
          correctDisplay: 'イ：発酵食品に具体的にどのようなものがあるのかがわからないから。',
          explanationHtml: '「たとえば、〜などがある」は直前の「たくさんの発酵食品」に対する具体例の補足。'
        },
        {
          id: 'pred_jpn_10',
          isPredicted: true,
          stageId: 'japanese',
          stageName: '国語の部屋',
          type: 'descriptive',
          category: '資料の読み取り記述（大問四対策）',
          promptHtml: `
            <p class="q-lead">下の表は、100gあたりの「大根」と「切り干し大根」の食物繊維の量を比較したものです。この表から読み取れることを、<strong>具体的な数値を用いて35字以内</strong>で書きなさい。</p>
            <div class="mini-table-wrap">
              <table class="mini-table" aria-label="大根と切り干し大根の食物繊維比較">
                <tbody>
                  <tr><th>食品（100gあたり）</th><th>大根（生）</th><th>切り干し大根（乾）</th></tr>
                  <tr><th>食物繊維の量</th><td>1.4 g</td><td class="highlight-cell">21.3 g</td></tr>
                </tbody>
              </table>
            </div>
          `,
          placeholder: '35字以内で記述しよう（例：生の大根に比べ、切り干し大根は食物繊維が1.4gから21.3gに増えている。）',
          hint: '「食物繊維」と2つの数値（1.4、21.3）を含めて35字以内で書こう',
          charLimit: 35,
          answer: '生の大根に比べ、切り干し大根は食物繊維が1.4gから21.3gに増えている。',
          keywordMode: 'all',
          keywordGroups: [['1.4'], ['21.3'], ['食物繊維']],
          correctDisplay: '生の大根に比べ、切り干し大根は食物繊維が1.4gから21.3gに増えている。',
          sampleAnswer: '生の大根に比べ、切り干し大根は食物繊維が1.4gから21.3gに増えている。',
          explanationHtml: '「比較対象」「項目名」「2つの数値（単位つき）」「変化（増えている）」の4要素を入れるのが満点のコツ。'
        }
      ]
    }
  ]
};
