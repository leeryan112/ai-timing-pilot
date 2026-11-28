// 由 build_data.py 自動產生，請勿手動修改。來源：文本、大綱、題目的 Markdown 檔。
window.MATERIALS = {
 "A": {
  "title": "Python 入門——數字、字串與 list",
  "preface": {
   "title": "開始之前：如何閱讀範例",
   "md": "- 本文的範例都是在 Python 的「互動模式」中執行：輸入一行指令，Python 立刻顯示結果。\n- 以 `>>>` 開頭的行是你輸入的指令；以 `...` 開頭的行是接續上一行的輸入；沒有這些符號的行，是 Python 顯示的結果。\n- `#` 之後到該行結尾的文字是註解，只是給人看的說明，Python 會忽略它。但如果 `#` 出現在引號裡面，它就只是一般的文字。\n- 程式出錯時，Python 會停止並顯示錯誤訊息，例如 `NameError: ...`，冒號前是錯誤的種類，冒號後是原因。本文的範例只列出錯誤訊息的這一行。\n\n```python\n# 這是一個註解\nspam = 1  # 這也是註解\ntext = \"# 這不是註解，因為它在引號內。\"\n```",
   "html": "<ul>\n<li>本文的範例都是在 Python 的「互動模式」中執行：輸入一行指令，Python 立刻顯示結果。</li>\n<li>以 <code>&gt;&gt;&gt;</code> 開頭的行是你輸入的指令；以 <code>...</code> 開頭的行是接續上一行的輸入；沒有這些符號的行，是 Python 顯示的結果。</li>\n<li><code>#</code> 之後到該行結尾的文字是註解，只是給人看的說明，Python 會忽略它。但如果 <code>#</code> 出現在引號裡面，它就只是一般的文字。</li>\n<li>程式出錯時，Python 會停止並顯示錯誤訊息，例如 <code>NameError: ...</code>，冒號前是錯誤的種類，冒號後是原因。本文的範例只列出錯誤訊息的這一行。</li>\n</ul>\n<pre><code class=\"language-python\"># 這是一個註解\nspam = 1  # 這也是註解\ntext = &quot;# 這不是註解，因為它在引號內。&quot;\n</code></pre>"
  },
  "units": [
   {
    "unit": 1,
    "name": "數字與變數",
    "title": "單元一：數字與變數",
    "md": "Python 可以當作一台簡單的計算機：輸入一個運算式，它就會算出結果。`+`、`-`、`*`、`/` 分別是加、減、乘、除。和數學一樣，乘、除會比加、減先算；括號 `()` 可以用來改變計算的順序：\n\n```python\n>>> 2 + 2\n4\n>>> 50 - 5*6\n20\n>>> (50 - 5*6) / 4\n5.0\n>>> 8 / 5  # 除法的結果一定是浮點數\n1.6\n```\n\n沒有小數點的數字，例如 `2`、`4`、`20`，屬於 `int`（整數）型別；有小數點的數字，例如 `5.0`、`1.6`，屬於 `float`（浮點數）型別。\n\n除法 `/` 永遠回傳 float。如果只想要整數的商，捨棄小數部分，可以用 `//`；要算餘數，可以用 `%`：\n\n```python\n>>> 17 / 3   # 一般除法，回傳浮點數\n5.666666666666667\n>>> 17 // 3  # 只取整數的商\n5\n>>> 17 % 3   # 取餘數\n2\n>>> 5 * 3 + 2  # 商 * 除數 + 餘數\n17\n```\n\n`//` 的正式名稱是「下取整除法」（floor division）：它不是單純把小數部分刪掉，而是取「小於或等於」真正商數的最大整數。對正數來說，這兩種說法的結果一樣；但遇到負數時就不同了。`-17 / 3` 約等於 -5.67，比它小的最大整數是 -6，而不是 -5。`%` 的結果也會配合 `//`，讓「商 * 除數 + 餘數」仍然等於原本的數：\n\n```python\n>>> -17 // 3\n-6\n>>> -17 % 3\n1\n>>> -6 * 3 + 1\n-17\n```\n\n計算次方用 `**`：\n\n```python\n>>> 5 ** 2  # 5 的平方\n25\n>>> 2 ** 7  # 2 的 7 次方\n128\n```\n\n要注意的是，`**` 的優先順序比負號高，所以 `-3**2` 會被當成 `-(3**2)`，結果是 `-9`。如果要得到 `9`，必須寫成 `(-3)**2`。\n\n等號 `=` 用來把值存進變數。賦值之後，Python 不會顯示任何結果：\n\n```python\n>>> width = 20\n>>> height = 5 * 9\n>>> width * height\n900\n```\n\n如果使用一個還沒有被賦值的變數，就會出錯：\n\n```python\n>>> n  # 嘗試使用還沒定義的變數\nNameError: name 'n' is not defined\n```\n\n當運算中同時有整數和浮點數時，整數會先被轉換成浮點數再計算，所以結果也是浮點數：\n\n```python\n>>> 4 * 3.75 - 1\n14.0\n```\n\n在互動模式中，最後一個印出的運算結果，會自動存進一個名為 `_`（底線）的變數。把 Python 當計算機用時，這讓接續計算變得很方便：\n\n```python\n>>> tax = 12.5 / 100\n>>> price = 100.50\n>>> price * tax\n12.5625\n>>> price + _\n113.0625\n>>> round(_, 2)\n113.06\n```\n\n`round(x, 2)` 會把 x 四捨五入到小數第二位。注意，`_` 應該只用來讀取，不要自己對它賦值。如果你寫了 `_ = 10`，就會建立一個同名的一般變數，蓋掉原本會自動更新的 `_`，之後它就不會再自動記住最後的結果了。另外，`_` 只在互動模式中有這個功能。",
    "html": "<p>Python 可以當作一台簡單的計算機：輸入一個運算式，它就會算出結果。<code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 分別是加、減、乘、除。和數學一樣，乘、除會比加、減先算；括號 <code>()</code> 可以用來改變計算的順序：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 2 + 2\n4\n&gt;&gt;&gt; 50 - 5*6\n20\n&gt;&gt;&gt; (50 - 5*6) / 4\n5.0\n&gt;&gt;&gt; 8 / 5  # 除法的結果一定是浮點數\n1.6\n</code></pre>\n<p>沒有小數點的數字，例如 <code>2</code>、<code>4</code>、<code>20</code>，屬於 <code>int</code>（整數）型別；有小數點的數字，例如 <code>5.0</code>、<code>1.6</code>，屬於 <code>float</code>（浮點數）型別。</p>\n<p>除法 <code>/</code> 永遠回傳 float。如果只想要整數的商，捨棄小數部分，可以用 <code>//</code>；要算餘數，可以用 <code>%</code>：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 17 / 3   # 一般除法，回傳浮點數\n5.666666666666667\n&gt;&gt;&gt; 17 // 3  # 只取整數的商\n5\n&gt;&gt;&gt; 17 % 3   # 取餘數\n2\n&gt;&gt;&gt; 5 * 3 + 2  # 商 * 除數 + 餘數\n17\n</code></pre>\n<p><code>//</code> 的正式名稱是「下取整除法」（floor division）：它不是單純把小數部分刪掉，而是取「小於或等於」真正商數的最大整數。對正數來說，這兩種說法的結果一樣；但遇到負數時就不同了。<code>-17 / 3</code> 約等於 -5.67，比它小的最大整數是 -6，而不是 -5。<code>%</code> 的結果也會配合 <code>//</code>，讓「商 * 除數 + 餘數」仍然等於原本的數：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; -17 // 3\n-6\n&gt;&gt;&gt; -17 % 3\n1\n&gt;&gt;&gt; -6 * 3 + 1\n-17\n</code></pre>\n<p>計算次方用 <code>**</code>：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 5 ** 2  # 5 的平方\n25\n&gt;&gt;&gt; 2 ** 7  # 2 的 7 次方\n128\n</code></pre>\n<p>要注意的是，<code>**</code> 的優先順序比負號高，所以 <code>-3**2</code> 會被當成 <code>-(3**2)</code>，結果是 <code>-9</code>。如果要得到 <code>9</code>，必須寫成 <code>(-3)**2</code>。</p>\n<p>等號 <code>=</code> 用來把值存進變數。賦值之後，Python 不會顯示任何結果：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; width = 20\n&gt;&gt;&gt; height = 5 * 9\n&gt;&gt;&gt; width * height\n900\n</code></pre>\n<p>如果使用一個還沒有被賦值的變數，就會出錯：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; n  # 嘗試使用還沒定義的變數\nNameError: name 'n' is not defined\n</code></pre>\n<p>當運算中同時有整數和浮點數時，整數會先被轉換成浮點數再計算，所以結果也是浮點數：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 4 * 3.75 - 1\n14.0\n</code></pre>\n<p>在互動模式中，最後一個印出的運算結果，會自動存進一個名為 <code>_</code>（底線）的變數。把 Python 當計算機用時，這讓接續計算變得很方便：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; tax = 12.5 / 100\n&gt;&gt;&gt; price = 100.50\n&gt;&gt;&gt; price * tax\n12.5625\n&gt;&gt;&gt; price + _\n113.0625\n&gt;&gt;&gt; round(_, 2)\n113.06\n</code></pre>\n<p><code>round(x, 2)</code> 會把 x 四捨五入到小數第二位。注意，<code>_</code> 應該只用來讀取，不要自己對它賦值。如果你寫了 <code>_ = 10</code>，就會建立一個同名的一般變數，蓋掉原本會自動更新的 <code>_</code>，之後它就不會再自動記住最後的結果了。另外，<code>_</code> 只在互動模式中有這個功能。</p>"
   },
   {
    "unit": 2,
    "name": "字串",
    "title": "單元二：字串",
    "md": "除了數字，Python 也能處理文字。文字在 Python 中稱為字串（`str` 型別），可以用單引號 `'...'` 或雙引號 `\"...\"` 包起來，兩者效果相同。被引號包起來的數字也是字串，不是數字：\n\n```python\n>>> 'spam eggs'  # 單引號\n'spam eggs'\n>>> \"Paris rabbit got your back :)! Yay!\"  # 雙引號\n'Paris rabbit got your back :)! Yay!'\n>>> '1975'  # 用引號包起來的數字也是字串\n'1975'\n```\n\n如果字串裡面需要出現引號，可以在引號前面加上 `\\` 來「跳脫」它，讓它被當成一般字元；或者改用另一種引號把整個字串包起來：\n\n```python\n>>> 'doesn\\'t'  # 用 \\' 跳脫單引號……\n\"doesn't\"\n>>> \"doesn't\"   # ……或改用雙引號\n\"doesn't\"\n>>> '\"Yes,\" they said.'\n'\"Yes,\" they said.'\n```\n\n在互動模式中，直接輸入字串和用 `print()` 印出字串，看起來可能不一樣。`print()` 會省略外面的引號，並且把特殊字元轉換成它代表的效果，例如 `\\n` 代表換行：\n\n```python\n>>> s = 'First line.\\nSecond line.'  # \\n 代表換行\n>>> s         # 沒有 print()，\\n 會原樣顯示\n'First line.\\nSecond line.'\n>>> print(s)  # 有 print()，\\n 會變成真的換行\nFirst line.\nSecond line.\n```\n\n如果字串裡有很多 `\\`，例如 Windows 的檔案路徑，`\\` 和後面的字母可能會被當成特殊字元。`\\n` 是換行，`\\t` 是跳格（tab）。這時可以使用「原始字串」（raw string）：在第一個引號前面加上 `r`，字串裡的 `\\` 就只是一般字元：\n\n```python\n>>> print('C:\\this\\name')   # \\t 被當成跳格，\\n 被當成換行\nC:      his\name\n>>> print(r'C:\\this\\name')  # 注意引號前的 r\nC:\\this\\name\n```\n\n原始字串有一個要小心的地方：它不能以奇數個 `\\` 結尾，例如 `r'C:\\'` 會出錯，因為最後的 `\\` 會把結尾的引號跳脫掉。\n\n字串也可以跨越好幾行，方法是用三個引號 `\"\"\"...\"\"\"` 或 `'''...'''` 包起來。這時每一行結尾的換行會自動成為字串的一部分；如果不想要某個換行，可以在那一行的結尾加上 `\\`：\n\n```python\n>>> print(\"\"\"\\\n... Usage: thingy [OPTIONS]\n...      -h               Display this usage message\n...      -H hostname      Hostname to connect to\n... \"\"\")\nUsage: thingy [OPTIONS]\n     -h               Display this usage message\n     -H hostname      Hostname to connect to\n\n```\n\n（第一行的 `\\` 讓字串不會以一個空行開頭；最後一行的換行則保留下來，所以輸出的最後有一個空行。）\n\n字串可以用 `+` 連接，用 `*` 重複：\n\n```python\n>>> 3 * 'un' + 'ium'  # 3 次 'un'，接著是 'ium'\n'unununium'\n```\n\n兩個以上直接相鄰、用引號寫出來的字串，會被自動連接起來。這在要把很長的字串分成好幾行來寫時很方便：\n\n```python\n>>> 'Py' 'thon'\n'Python'\n>>> text = ('Put several strings within parentheses '\n...         'to have them joined together.')\n>>> text\n'Put several strings within parentheses to have them joined together.'\n```\n\n但這個自動連接只適用於直接寫出來的字串，不適用於變數或運算式。要連接變數和字串，必須用 `+`：\n\n```python\n>>> prefix = 'Py'\n>>> prefix 'thon'      # 變數和字串不能直接相鄰\nSyntaxError: invalid syntax\n>>> ('un' * 3) 'ium'   # 運算式和字串也不行\nSyntaxError: invalid syntax\n>>> prefix + 'thon'\n'Python'\n```\n\n內建的 `len()` 函式會回傳字串的長度，也就是字元的數量：\n\n```python\n>>> s = 'supercalifragilisticexpialidocious'\n>>> len(s)\n34\n```\n\n計算長度時要注意，像 `\\n`、`\\t` 這種用 `\\` 寫出來的特殊字元，雖然寫成兩個符號，但只算一個字元。",
    "html": "<p>除了數字，Python 也能處理文字。文字在 Python 中稱為字串（<code>str</code> 型別），可以用單引號 <code>'...'</code> 或雙引號 <code>\"...\"</code> 包起來，兩者效果相同。被引號包起來的數字也是字串，不是數字：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 'spam eggs'  # 單引號\n'spam eggs'\n&gt;&gt;&gt; &quot;Paris rabbit got your back :)! Yay!&quot;  # 雙引號\n'Paris rabbit got your back :)! Yay!'\n&gt;&gt;&gt; '1975'  # 用引號包起來的數字也是字串\n'1975'\n</code></pre>\n<p>如果字串裡面需要出現引號，可以在引號前面加上 <code>\\</code> 來「跳脫」它，讓它被當成一般字元；或者改用另一種引號把整個字串包起來：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 'doesn\\'t'  # 用 \\' 跳脫單引號……\n&quot;doesn't&quot;\n&gt;&gt;&gt; &quot;doesn't&quot;   # ……或改用雙引號\n&quot;doesn't&quot;\n&gt;&gt;&gt; '&quot;Yes,&quot; they said.'\n'&quot;Yes,&quot; they said.'\n</code></pre>\n<p>在互動模式中，直接輸入字串和用 <code>print()</code> 印出字串，看起來可能不一樣。<code>print()</code> 會省略外面的引號，並且把特殊字元轉換成它代表的效果，例如 <code>\\n</code> 代表換行：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; s = 'First line.\\nSecond line.'  # \\n 代表換行\n&gt;&gt;&gt; s         # 沒有 print()，\\n 會原樣顯示\n'First line.\\nSecond line.'\n&gt;&gt;&gt; print(s)  # 有 print()，\\n 會變成真的換行\nFirst line.\nSecond line.\n</code></pre>\n<p>如果字串裡有很多 <code>\\</code>，例如 Windows 的檔案路徑，<code>\\</code> 和後面的字母可能會被當成特殊字元。<code>\\n</code> 是換行，<code>\\t</code> 是跳格（tab）。這時可以使用「原始字串」（raw string）：在第一個引號前面加上 <code>r</code>，字串裡的 <code>\\</code> 就只是一般字元：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; print('C:\\this\\name')   # \\t 被當成跳格，\\n 被當成換行\nC:      his\name\n&gt;&gt;&gt; print(r'C:\\this\\name')  # 注意引號前的 r\nC:\\this\\name\n</code></pre>\n<p>原始字串有一個要小心的地方：它不能以奇數個 <code>\\</code> 結尾，例如 <code>r'C:\\'</code> 會出錯，因為最後的 <code>\\</code> 會把結尾的引號跳脫掉。</p>\n<p>字串也可以跨越好幾行，方法是用三個引號 <code>\"\"\"...\"\"\"</code> 或 <code>'''...'''</code> 包起來。這時每一行結尾的換行會自動成為字串的一部分；如果不想要某個換行，可以在那一行的結尾加上 <code>\\</code>：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; print(&quot;&quot;&quot;\\\n... Usage: thingy [OPTIONS]\n...      -h               Display this usage message\n...      -H hostname      Hostname to connect to\n... &quot;&quot;&quot;)\nUsage: thingy [OPTIONS]\n     -h               Display this usage message\n     -H hostname      Hostname to connect to\n\n</code></pre>\n<p>（第一行的 <code>\\</code> 讓字串不會以一個空行開頭；最後一行的換行則保留下來，所以輸出的最後有一個空行。）</p>\n<p>字串可以用 <code>+</code> 連接，用 <code>*</code> 重複：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 3 * 'un' + 'ium'  # 3 次 'un'，接著是 'ium'\n'unununium'\n</code></pre>\n<p>兩個以上直接相鄰、用引號寫出來的字串，會被自動連接起來。這在要把很長的字串分成好幾行來寫時很方便：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 'Py' 'thon'\n'Python'\n&gt;&gt;&gt; text = ('Put several strings within parentheses '\n...         'to have them joined together.')\n&gt;&gt;&gt; text\n'Put several strings within parentheses to have them joined together.'\n</code></pre>\n<p>但這個自動連接只適用於直接寫出來的字串，不適用於變數或運算式。要連接變數和字串，必須用 <code>+</code>：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; prefix = 'Py'\n&gt;&gt;&gt; prefix 'thon'      # 變數和字串不能直接相鄰\nSyntaxError: invalid syntax\n&gt;&gt;&gt; ('un' * 3) 'ium'   # 運算式和字串也不行\nSyntaxError: invalid syntax\n&gt;&gt;&gt; prefix + 'thon'\n'Python'\n</code></pre>\n<p>內建的 <code>len()</code> 函式會回傳字串的長度，也就是字元的數量：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; s = 'supercalifragilisticexpialidocious'\n&gt;&gt;&gt; len(s)\n34\n</code></pre>\n<p>計算長度時要注意，像 <code>\\n</code>、<code>\\t</code> 這種用 <code>\\</code> 寫出來的特殊字元，雖然寫成兩個符號，但只算一個字元。</p>"
   },
   {
    "unit": 3,
    "name": "索引與切片",
    "title": "單元三：索引與切片",
    "md": "字串中的每個字元都有一個位置編號，稱為索引（index）。第一個字元的索引是 0，不是 1。用方括號加上索引，可以取出那個位置的字元：\n\n```python\n>>> word = 'Python'\n>>> word[0]  # 位置 0 的字元\n'P'\n>>> word[5]  # 位置 5 的字元\n'n'\n```\n\n索引也可以是負數，代表從右邊開始數。因為 -0 和 0 相同，所以負的索引從 -1 開始：\n\n```python\n>>> word[-1]  # 最後一個字元\n'n'\n>>> word[-2]  # 倒數第二個字元\n'o'\n>>> word[-6]\n'P'\n```\n\n索引只能取出一個字元；「切片」（slicing）則可以取出一段子字串。寫法是 `[起點:終點]`，其中**起點會被包含，終點不會被包含**：\n\n```python\n>>> word[0:2]  # 從位置 0（包含）到位置 2（不包含）\n'Py'\n>>> word[2:5]  # 從位置 2（包含）到位置 5（不包含）\n'tho'\n```\n\n切片的起點和終點都可以省略。省略起點時，預設從開頭開始；省略終點時，預設一直取到結尾：\n\n```python\n>>> word[:2]   # 從開頭到位置 2（不包含）\n'Py'\n>>> word[4:]   # 從位置 4（包含）到結尾\n'on'\n>>> word[-2:]  # 從倒數第二個（包含）到結尾\n'on'\n```\n\n正索引和負索引也可以混在一起用，規則一樣是「起點包含、終點不包含」。如果起點在終點的右邊，切片不會出錯，而是得到一個空字串：\n\n```python\n>>> word[:-2]   # 從開頭到倒數第二個（不包含）\n'Pyth'\n>>> word[-3:-1] # 從倒數第三個（包含）到倒數第一個（不包含）\n'ho'\n>>> word[1:-1]  # 去掉頭尾各一個字元\n'ytho'\n>>> word[4:2]   # 起點在終點右邊\n''\n```\n\n因為起點一定包含、終點一定不包含，所以 `s[:i] + s[i:]` 永遠會等於原本的 `s`：\n\n```python\n>>> word[:2] + word[2:]\n'Python'\n>>> word[:4] + word[4:]\n'Python'\n```\n\n有一個方法可以幫助記住切片怎麼運作：把索引想成指向字元「之間」的位置，第一個字元的左邊是 0。一個有 n 個字元的字串，最後一個字元的右邊就是 n：\n\n```\n +---+---+---+---+---+---+\n | P | y | t | h | o | n |\n +---+---+---+---+---+---+\n 0   1   2   3   4   5   6\n-6  -5  -4  -3  -2  -1\n```\n\n第一排數字是索引 0 到 6 的位置，第二排是對應的負索引。從 i 到 j 的切片，包含標示 i 和 j 的這兩條邊之間的所有字元。如果兩個索引都是非負數，而且都在字串範圍內，切片的長度就等於兩個索引的差，例如 `word[1:3]` 的長度是 2。\n\n使用超出範圍的索引會出錯，但切片遇到超出範圍的索引時，不會出錯：\n\n```python\n>>> word[42]    # 這個字只有 6 個字元\nIndexError: string index out of range\n>>> word[4:42]\n'on'\n>>> word[42:]\n''\n```\n\nPython 的字串不能被修改，也就是說字串是「不可變的」（immutable）。所以對字串的某個位置賦值會出錯：\n\n```python\n>>> word[0] = 'J'\nTypeError: 'str' object does not support item assignment\n>>> word[2:] = 'py'\nTypeError: 'str' object does not support item assignment\n```\n\n如果需要不一樣的字串，就必須建立一個新的：\n\n```python\n>>> 'J' + word[1:]\n'Jython'\n>>> word[:2] + 'py'\n'Pypy'\n```\n\n因為每一次運算都會產生新的字串，所以當好幾行程式接連修改同一個變數時，要一行一行追蹤變數**當下**的值。例如：\n\n```python\n>>> s = 'Python'\n>>> s = s[1:] + s[0]   # s 原本是 'Python'\n>>> s\n'ythonP'\n>>> s = s[:-1] * 2     # 這時 s 已經是 'ythonP'\n>>> s\n'ythonython'\n>>> len(s)\n10\n```\n\n第二行的 `s[1:]` 是 `'ython'`、`s[0]` 是 `'P'`，接起來得到 `'ythonP'`，再存回 `s`。第三行用的是**更新後**的 `s`：`s[:-1]` 去掉最後的 `'P'` 得到 `'ython'`，重複兩次就是 `'ythonython'`。如果第三行誤用了最初的 `'Python'`，就會得到錯誤的答案。",
    "html": "<p>字串中的每個字元都有一個位置編號，稱為索引（index）。第一個字元的索引是 0，不是 1。用方括號加上索引，可以取出那個位置的字元：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word = 'Python'\n&gt;&gt;&gt; word[0]  # 位置 0 的字元\n'P'\n&gt;&gt;&gt; word[5]  # 位置 5 的字元\n'n'\n</code></pre>\n<p>索引也可以是負數，代表從右邊開始數。因為 -0 和 0 相同，所以負的索引從 -1 開始：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word[-1]  # 最後一個字元\n'n'\n&gt;&gt;&gt; word[-2]  # 倒數第二個字元\n'o'\n&gt;&gt;&gt; word[-6]\n'P'\n</code></pre>\n<p>索引只能取出一個字元；「切片」（slicing）則可以取出一段子字串。寫法是 <code>[起點:終點]</code>，其中<strong>起點會被包含，終點不會被包含</strong>：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word[0:2]  # 從位置 0（包含）到位置 2（不包含）\n'Py'\n&gt;&gt;&gt; word[2:5]  # 從位置 2（包含）到位置 5（不包含）\n'tho'\n</code></pre>\n<p>切片的起點和終點都可以省略。省略起點時，預設從開頭開始；省略終點時，預設一直取到結尾：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word[:2]   # 從開頭到位置 2（不包含）\n'Py'\n&gt;&gt;&gt; word[4:]   # 從位置 4（包含）到結尾\n'on'\n&gt;&gt;&gt; word[-2:]  # 從倒數第二個（包含）到結尾\n'on'\n</code></pre>\n<p>正索引和負索引也可以混在一起用，規則一樣是「起點包含、終點不包含」。如果起點在終點的右邊，切片不會出錯，而是得到一個空字串：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word[:-2]   # 從開頭到倒數第二個（不包含）\n'Pyth'\n&gt;&gt;&gt; word[-3:-1] # 從倒數第三個（包含）到倒數第一個（不包含）\n'ho'\n&gt;&gt;&gt; word[1:-1]  # 去掉頭尾各一個字元\n'ytho'\n&gt;&gt;&gt; word[4:2]   # 起點在終點右邊\n''\n</code></pre>\n<p>因為起點一定包含、終點一定不包含，所以 <code>s[:i] + s[i:]</code> 永遠會等於原本的 <code>s</code>：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word[:2] + word[2:]\n'Python'\n&gt;&gt;&gt; word[:4] + word[4:]\n'Python'\n</code></pre>\n<p>有一個方法可以幫助記住切片怎麼運作：把索引想成指向字元「之間」的位置，第一個字元的左邊是 0。一個有 n 個字元的字串，最後一個字元的右邊就是 n：</p>\n<pre><code> +---+---+---+---+---+---+\n | P | y | t | h | o | n |\n +---+---+---+---+---+---+\n 0   1   2   3   4   5   6\n-6  -5  -4  -3  -2  -1\n</code></pre>\n<p>第一排數字是索引 0 到 6 的位置，第二排是對應的負索引。從 i 到 j 的切片，包含標示 i 和 j 的這兩條邊之間的所有字元。如果兩個索引都是非負數，而且都在字串範圍內，切片的長度就等於兩個索引的差，例如 <code>word[1:3]</code> 的長度是 2。</p>\n<p>使用超出範圍的索引會出錯，但切片遇到超出範圍的索引時，不會出錯：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word[42]    # 這個字只有 6 個字元\nIndexError: string index out of range\n&gt;&gt;&gt; word[4:42]\n'on'\n&gt;&gt;&gt; word[42:]\n''\n</code></pre>\n<p>Python 的字串不能被修改，也就是說字串是「不可變的」（immutable）。所以對字串的某個位置賦值會出錯：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; word[0] = 'J'\nTypeError: 'str' object does not support item assignment\n&gt;&gt;&gt; word[2:] = 'py'\nTypeError: 'str' object does not support item assignment\n</code></pre>\n<p>如果需要不一樣的字串，就必須建立一個新的：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 'J' + word[1:]\n'Jython'\n&gt;&gt;&gt; word[:2] + 'py'\n'Pypy'\n</code></pre>\n<p>因為每一次運算都會產生新的字串，所以當好幾行程式接連修改同一個變數時，要一行一行追蹤變數<strong>當下</strong>的值。例如：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; s = 'Python'\n&gt;&gt;&gt; s = s[1:] + s[0]   # s 原本是 'Python'\n&gt;&gt;&gt; s\n'ythonP'\n&gt;&gt;&gt; s = s[:-1] * 2     # 這時 s 已經是 'ythonP'\n&gt;&gt;&gt; s\n'ythonython'\n&gt;&gt;&gt; len(s)\n10\n</code></pre>\n<p>第二行的 <code>s[1:]</code> 是 <code>'ython'</code>、<code>s[0]</code> 是 <code>'P'</code>，接起來得到 <code>'ythonP'</code>，再存回 <code>s</code>。第三行用的是<strong>更新後</strong>的 <code>s</code>：<code>s[:-1]</code> 去掉最後的 <code>'P'</code> 得到 <code>'ython'</code>，重複兩次就是 <code>'ythonython'</code>。如果第三行誤用了最初的 <code>'Python'</code>，就會得到錯誤的答案。</p>"
   },
   {
    "unit": 4,
    "name": "list 與第一個迴圈",
    "title": "單元四：list 與第一個迴圈",
    "md": "list（串列）可以把多個值組合在一起，寫法是用方括號包住、以逗號分隔的一串值，每個值稱為一個元素。list 的元素可以是不同的型別，但通常會是同一種：\n\n```python\n>>> squares = [1, 4, 9, 16, 25]\n>>> squares\n[1, 4, 9, 16, 25]\n```\n\nlist 和字串一樣，可以使用索引和切片，也可以用 `+` 連接：\n\n```python\n>>> squares[0]    # 索引回傳一個元素\n1\n>>> squares[-1]\n25\n>>> squares[-3:]  # 切片回傳一個新的 list\n[9, 16, 25]\n>>> squares + [36, 49, 64, 81, 100]\n[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\n>>> squares        # 用 + 連接會產生新的 list，原本的 squares 沒有改變\n[1, 4, 9, 16, 25]\n```\n\n但和字串不同的是，list 是「可變的」（mutable），可以修改它的內容。也可以用 `append()` 在 list 的尾端加入新元素：\n\n```python\n>>> cubes = [1, 8, 27, 65, 125]  # 這裡有個錯\n>>> 4 ** 3  # 4 的立方是 64，不是 65！\n64\n>>> cubes[3] = 64  # 換掉錯誤的值\n>>> cubes.append(216)  # 加入 6 的立方\n>>> cubes\n[1, 8, 27, 64, 125, 216]\n```\n\n在 Python 中，單純的賦值永遠不會複製資料。把一個 list 指定給另一個變數時，兩個變數指向的是**同一個** list。透過其中一個變數修改 list，另一個變數也會看到這個改變：\n\n```python\n>>> rgb = [\"Red\", \"Green\", \"Blue\"]\n>>> rgba = rgb\n>>> rgba.append(\"Alph\")\n>>> rgb\n['Red', 'Green', 'Blue', 'Alph']\n```\n\n切片則一定會回傳一個新的 list。所以 `rgba[:]` 會得到一份複本，修改複本不會影響原本的 list：\n\n```python\n>>> correct_rgba = rgba[:]\n>>> correct_rgba[-1] = \"Alpha\"\n>>> correct_rgba\n['Red', 'Green', 'Blue', 'Alpha']\n>>> rgba\n['Red', 'Green', 'Blue', 'Alph']\n```\n\n也可以對切片賦值，這甚至能改變 list 的長度：\n\n```python\n>>> letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g']\n>>> letters[2:5] = ['C', 'D', 'E']  # 替換一段元素\n>>> letters\n['a', 'b', 'C', 'D', 'E', 'f', 'g']\n>>> letters[2:5] = []                # 刪除這段元素\n>>> letters\n['a', 'b', 'f', 'g']\n>>> len(letters)\n4\n>>> letters[:] = []                  # 把所有元素換成空的，等於清空 list\n>>> letters\n[]\n```\n\nlist 裡面也可以再放 list，形成「巢狀」的 list。取值時，第一個索引選出外層的元素，第二個索引再從那個元素裡選：\n\n```python\n>>> a = ['a', 'b', 'c']\n>>> n = [1, 2, 3]\n>>> x = [a, n]\n>>> x\n[['a', 'b', 'c'], [1, 2, 3]]\n>>> x[0]\n['a', 'b', 'c']\n>>> x[0][1]\n'b'\n>>> len(x)      # x 只有兩個元素，每個元素都是一個 list\n2\n```\n\n要注意，`x` 裡面放的是 `a` 和 `n` 這兩個 list 本身，而不是它們的複本。所以之後修改 `a`，從 `x` 也會看到這個改變：\n\n```python\n>>> a.append('d')\n>>> x\n[['a', 'b', 'c', 'd'], [1, 2, 3]]\n```\n\n把前面的規則放在一起時，最好一步一步追蹤每個變數指向哪一個 list：\n\n```python\n>>> p = [1, 2]\n>>> q = p        # q 和 p 指向同一個 list\n>>> r = p[:]     # r 是一份新的複本\n>>> q.append(3)  # 修改的是 p 和 q 共用的那個 list\n>>> r.append(4)  # 只修改複本\n>>> p, q, r\n([1, 2, 3], [1, 2, 3], [1, 2, 4])\n```\n\n| 執行到 | p | q | r |\n|---|---|---|---|\n| `p = [1, 2]` | [1, 2] | （還沒有） | （還沒有） |\n| `q = p` | [1, 2] | 同一個：[1, 2] | （還沒有） |\n| `r = p[:]` | [1, 2] | 同一個：[1, 2] | 新的：[1, 2] |\n| `q.append(3)` | [1, 2, 3] | 同一個：[1, 2, 3] | [1, 2] |\n| `r.append(4)` | [1, 2, 3] | 同一個：[1, 2, 3] | [1, 2, 4] |\n\n（`p, q, r` 會一次顯示三個值，外面的小括號是 Python 顯示多個值的方式。）\n\n學會這些之後，就可以寫出比 2 加 2 更複雜的程式。例如，下面的程式會印出費氏數列的前幾項（費氏數列的每一項都是前兩項的和）：\n\n```python\n>>> a, b = 0, 1\n>>> while a < 10:\n...     print(a)\n...     a, b = b, a+b\n...\n0\n1\n1\n2\n3\n5\n8\n```\n\n這個例子用到了幾個新的寫法：\n\n- 第一行是「多重賦值」：變數 `a` 和 `b` 同時得到新的值 0 和 1。最後一行又用了一次多重賦值：等號右邊的運算式會**全部先算完**，然後才賦值給左邊的變數。所以 `a, b = b, a+b` 中的 `a+b`，用的是還沒被更新的舊 `a`。\n- `while` 迴圈會在條件成立時一直重複執行（這裡的條件是 `a < 10`）。在 Python 中，任何非零的整數都被當成「真」，零是「假」；條件也可以是字串或 list，長度不是零就是真，空的就是假。比較運算子有 `<`（小於）、`>`（大於）、`==`（等於）、`<=`（小於等於）、`>=`（大於等於）、`!=`（不等於）。注意「等於」是兩個等號 `==`，一個等號 `=` 是賦值。\n- 迴圈的主體要**縮排**。Python 用縮排來表示哪些陳述式屬於同一組，同一組裡的縮排方式和數量必須一致。在互動模式中，輸入完迴圈後要多按一次 Enter 輸入空行，表示迴圈結束。\n- `print()` 可以一次印出好幾個值，印出時字串不會帶引號，值和值之間會自動加一個空格：\n\n```python\n>>> i = 256*256\n>>> print('The value of i is', i)\nThe value of i is 65536\n```\n\n`print()` 預設在結尾換行。用 `end` 可以改成以其他字串結尾：\n\n```python\n>>> a, b = 0, 1\n>>> while a < 1000:\n...     print(a, end=',')\n...     a, b = b, a+b\n...\n0,1,1,2,3,5,8,13,21,34,55,89,144,233,377,610,987,\n```",
    "html": "<p>list（串列）可以把多個值組合在一起，寫法是用方括號包住、以逗號分隔的一串值，每個值稱為一個元素。list 的元素可以是不同的型別，但通常會是同一種：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; squares = [1, 4, 9, 16, 25]\n&gt;&gt;&gt; squares\n[1, 4, 9, 16, 25]\n</code></pre>\n<p>list 和字串一樣，可以使用索引和切片，也可以用 <code>+</code> 連接：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; squares[0]    # 索引回傳一個元素\n1\n&gt;&gt;&gt; squares[-1]\n25\n&gt;&gt;&gt; squares[-3:]  # 切片回傳一個新的 list\n[9, 16, 25]\n&gt;&gt;&gt; squares + [36, 49, 64, 81, 100]\n[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\n&gt;&gt;&gt; squares        # 用 + 連接會產生新的 list，原本的 squares 沒有改變\n[1, 4, 9, 16, 25]\n</code></pre>\n<p>但和字串不同的是，list 是「可變的」（mutable），可以修改它的內容。也可以用 <code>append()</code> 在 list 的尾端加入新元素：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; cubes = [1, 8, 27, 65, 125]  # 這裡有個錯\n&gt;&gt;&gt; 4 ** 3  # 4 的立方是 64，不是 65！\n64\n&gt;&gt;&gt; cubes[3] = 64  # 換掉錯誤的值\n&gt;&gt;&gt; cubes.append(216)  # 加入 6 的立方\n&gt;&gt;&gt; cubes\n[1, 8, 27, 64, 125, 216]\n</code></pre>\n<p>在 Python 中，單純的賦值永遠不會複製資料。把一個 list 指定給另一個變數時，兩個變數指向的是<strong>同一個</strong> list。透過其中一個變數修改 list，另一個變數也會看到這個改變：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; rgb = [&quot;Red&quot;, &quot;Green&quot;, &quot;Blue&quot;]\n&gt;&gt;&gt; rgba = rgb\n&gt;&gt;&gt; rgba.append(&quot;Alph&quot;)\n&gt;&gt;&gt; rgb\n['Red', 'Green', 'Blue', 'Alph']\n</code></pre>\n<p>切片則一定會回傳一個新的 list。所以 <code>rgba[:]</code> 會得到一份複本，修改複本不會影響原本的 list：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; correct_rgba = rgba[:]\n&gt;&gt;&gt; correct_rgba[-1] = &quot;Alpha&quot;\n&gt;&gt;&gt; correct_rgba\n['Red', 'Green', 'Blue', 'Alpha']\n&gt;&gt;&gt; rgba\n['Red', 'Green', 'Blue', 'Alph']\n</code></pre>\n<p>也可以對切片賦值，這甚至能改變 list 的長度：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g']\n&gt;&gt;&gt; letters[2:5] = ['C', 'D', 'E']  # 替換一段元素\n&gt;&gt;&gt; letters\n['a', 'b', 'C', 'D', 'E', 'f', 'g']\n&gt;&gt;&gt; letters[2:5] = []                # 刪除這段元素\n&gt;&gt;&gt; letters\n['a', 'b', 'f', 'g']\n&gt;&gt;&gt; len(letters)\n4\n&gt;&gt;&gt; letters[:] = []                  # 把所有元素換成空的，等於清空 list\n&gt;&gt;&gt; letters\n[]\n</code></pre>\n<p>list 裡面也可以再放 list，形成「巢狀」的 list。取值時，第一個索引選出外層的元素，第二個索引再從那個元素裡選：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; a = ['a', 'b', 'c']\n&gt;&gt;&gt; n = [1, 2, 3]\n&gt;&gt;&gt; x = [a, n]\n&gt;&gt;&gt; x\n[['a', 'b', 'c'], [1, 2, 3]]\n&gt;&gt;&gt; x[0]\n['a', 'b', 'c']\n&gt;&gt;&gt; x[0][1]\n'b'\n&gt;&gt;&gt; len(x)      # x 只有兩個元素，每個元素都是一個 list\n2\n</code></pre>\n<p>要注意，<code>x</code> 裡面放的是 <code>a</code> 和 <code>n</code> 這兩個 list 本身，而不是它們的複本。所以之後修改 <code>a</code>，從 <code>x</code> 也會看到這個改變：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; a.append('d')\n&gt;&gt;&gt; x\n[['a', 'b', 'c', 'd'], [1, 2, 3]]\n</code></pre>\n<p>把前面的規則放在一起時，最好一步一步追蹤每個變數指向哪一個 list：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; p = [1, 2]\n&gt;&gt;&gt; q = p        # q 和 p 指向同一個 list\n&gt;&gt;&gt; r = p[:]     # r 是一份新的複本\n&gt;&gt;&gt; q.append(3)  # 修改的是 p 和 q 共用的那個 list\n&gt;&gt;&gt; r.append(4)  # 只修改複本\n&gt;&gt;&gt; p, q, r\n([1, 2, 3], [1, 2, 3], [1, 2, 4])\n</code></pre>\n<table>\n<thead>\n<tr>\n<th>執行到</th>\n<th>p</th>\n<th>q</th>\n<th>r</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>p = [1, 2]</code></td>\n<td>[1, 2]</td>\n<td>（還沒有）</td>\n<td>（還沒有）</td>\n</tr>\n<tr>\n<td><code>q = p</code></td>\n<td>[1, 2]</td>\n<td>同一個：[1, 2]</td>\n<td>（還沒有）</td>\n</tr>\n<tr>\n<td><code>r = p[:]</code></td>\n<td>[1, 2]</td>\n<td>同一個：[1, 2]</td>\n<td>新的：[1, 2]</td>\n</tr>\n<tr>\n<td><code>q.append(3)</code></td>\n<td>[1, 2, 3]</td>\n<td>同一個：[1, 2, 3]</td>\n<td>[1, 2]</td>\n</tr>\n<tr>\n<td><code>r.append(4)</code></td>\n<td>[1, 2, 3]</td>\n<td>同一個：[1, 2, 3]</td>\n<td>[1, 2, 4]</td>\n</tr>\n</tbody>\n</table>\n<p>（<code>p, q, r</code> 會一次顯示三個值，外面的小括號是 Python 顯示多個值的方式。）</p>\n<p>學會這些之後，就可以寫出比 2 加 2 更複雜的程式。例如，下面的程式會印出費氏數列的前幾項（費氏數列的每一項都是前兩項的和）：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; a, b = 0, 1\n&gt;&gt;&gt; while a &lt; 10:\n...     print(a)\n...     a, b = b, a+b\n...\n0\n1\n1\n2\n3\n5\n8\n</code></pre>\n<p>這個例子用到了幾個新的寫法：</p>\n<ul>\n<li>第一行是「多重賦值」：變數 <code>a</code> 和 <code>b</code> 同時得到新的值 0 和 1。最後一行又用了一次多重賦值：等號右邊的運算式會<strong>全部先算完</strong>，然後才賦值給左邊的變數。所以 <code>a, b = b, a+b</code> 中的 <code>a+b</code>，用的是還沒被更新的舊 <code>a</code>。</li>\n<li><code>while</code> 迴圈會在條件成立時一直重複執行（這裡的條件是 <code>a &lt; 10</code>）。在 Python 中，任何非零的整數都被當成「真」，零是「假」；條件也可以是字串或 list，長度不是零就是真，空的就是假。比較運算子有 <code>&lt;</code>（小於）、<code>&gt;</code>（大於）、<code>==</code>（等於）、<code>&lt;=</code>（小於等於）、<code>&gt;=</code>（大於等於）、<code>!=</code>（不等於）。注意「等於」是兩個等號 <code>==</code>，一個等號 <code>=</code> 是賦值。</li>\n<li>迴圈的主體要<strong>縮排</strong>。Python 用縮排來表示哪些陳述式屬於同一組，同一組裡的縮排方式和數量必須一致。在互動模式中，輸入完迴圈後要多按一次 Enter 輸入空行，表示迴圈結束。</li>\n<li><code>print()</code> 可以一次印出好幾個值，印出時字串不會帶引號，值和值之間會自動加一個空格：</li>\n</ul>\n<pre><code class=\"language-python\">&gt;&gt;&gt; i = 256*256\n&gt;&gt;&gt; print('The value of i is', i)\nThe value of i is 65536\n</code></pre>\n<p><code>print()</code> 預設在結尾換行。用 <code>end</code> 可以改成以其他字串結尾：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; a, b = 0, 1\n&gt;&gt;&gt; while a &lt; 1000:\n...     print(a, end=',')\n...     a, b = b, a+b\n...\n0,1,1,2,3,5,8,13,21,34,55,89,144,233,377,610,987,\n</code></pre>"
   }
  ],
  "attribution_html": "<p>本文本改寫自 Python 官方說明文件臺灣繁體中文版〈3. 一個非正式的 Python 簡介〉（Python 3.14 教學，https://docs.python.org/zh-tw/3.14/tutorial/introduction.html ）。Copyright © 2001 Python Software Foundation，依 Python Software Foundation License Version 2 授權使用；文件中的範例程式碼另依 Zero-Clause BSD 授權。</p>",
  "attribution_md": "本文本改寫自 Python 官方說明文件臺灣繁體中文版〈3. 一個非正式的 Python 簡介〉（Python 3.14 教學，https://docs.python.org/zh-tw/3.14/tutorial/introduction.html ）。Copyright © 2001 Python Software Foundation，依 Python Software Foundation License Version 2 授權使用；文件中的範例程式碼另依 Zero-Clause BSD 授權。"
 },
 "B": {
  "title": "Python 流程控制——if、for、range 與迴圈",
  "preface": {
   "title": "開始之前：基礎知識",
   "md": "- 以 `>>>` 開頭的行是輸入的指令；以 `...` 開頭的行是接續上一行的輸入；沒有這些符號的行，是 Python 顯示的結果。`#` 之後的文字是註解，Python 會忽略。\n- `x = 5` 會把 5 存進變數 `x`。`==` 是「等於」的比較，`!=` 是「不等於」，另外還有 `<`、`>`、`<=`、`>=`。\n- `17 // 3` 是只取整數的商（結果是 5），`17 % 3` 是餘數（結果是 2）。所以 `n % x == 0` 的意思是「n 可以被 x 整除」。\n- `print(a, b)` 會印出 `a` 和 `b`，中間以空格分開，印完後換行。\n- `['cat', 'dog']` 是一個 list（串列），用來存放多個值。`a[0]` 取出第一個元素（索引從 0 開始），`len(a)` 回傳元素的個數；對字串使用 `len()`，會回傳字元的個數。\n- `while 條件:` 會在條件成立時，重複執行底下縮排的程式。Python 用縮排表示哪些程式屬於同一組。",
   "html": "<ul>\n<li>以 <code>&gt;&gt;&gt;</code> 開頭的行是輸入的指令；以 <code>...</code> 開頭的行是接續上一行的輸入；沒有這些符號的行，是 Python 顯示的結果。<code>#</code> 之後的文字是註解，Python 會忽略。</li>\n<li><code>x = 5</code> 會把 5 存進變數 <code>x</code>。<code>==</code> 是「等於」的比較，<code>!=</code> 是「不等於」，另外還有 <code>&lt;</code>、<code>&gt;</code>、<code>&lt;=</code>、<code>&gt;=</code>。</li>\n<li><code>17 // 3</code> 是只取整數的商（結果是 5），<code>17 % 3</code> 是餘數（結果是 2）。所以 <code>n % x == 0</code> 的意思是「n 可以被 x 整除」。</li>\n<li><code>print(a, b)</code> 會印出 <code>a</code> 和 <code>b</code>，中間以空格分開，印完後換行。</li>\n<li><code>['cat', 'dog']</code> 是一個 list（串列），用來存放多個值。<code>a[0]</code> 取出第一個元素（索引從 0 開始），<code>len(a)</code> 回傳元素的個數；對字串使用 <code>len()</code>，會回傳字元的個數。</li>\n<li><code>while 條件:</code> 會在條件成立時，重複執行底下縮排的程式。Python 用縮排表示哪些程式屬於同一組。</li>\n</ul>"
  },
  "units": [
   {
    "unit": 1,
    "name": "if 與 for 陳述式",
    "title": "單元一：if 與 for 陳述式",
    "md": "最常見的陳述式大概就是 `if`。例如：\n\n```python\n>>> x = int(input(\"Please enter an integer: \"))\nPlease enter an integer: 42\n>>> if x < 0:\n...     x = 0\n...     print('Negative changed to zero')\n... elif x == 0:\n...     print('Zero')\n... elif x == 1:\n...     print('Single')\n... else:\n...     print('More')\n...\nMore\n```\n\n（`input()` 會顯示提示文字並等待使用者輸入，`int()` 把輸入的文字轉換成整數。這裡使用者輸入了 42。）\n\n`if` 陳述式中可以有零個或多個 `elif`，`else` 也不是必要的。`elif` 是「else if」的縮寫，用來避免過多層的縮排。Python 會從上到下依序檢查條件，執行**第一個**成立的條件底下的程式，其餘的就跳過。一連串的 `if … elif … elif …` 可以取代其他程式語言中的 `switch` 或 `case` 陳述式。\n\n如果要把同一個值和好幾個固定的值比較，也可以使用 `match` 陳述式。`match` 會拿一個值，依序和每個 `case` 後面的「模式」比較，只執行**第一個**符合的 `case`：\n\n```python\ndef http_error(status):\n    match status:\n        case 400:\n            return \"Bad request\"\n        case 404:\n            return \"Not found\"\n        case 401 | 403:\n            return \"Not allowed\"\n        case _:\n            return \"Something's wrong with the internet\"\n```\n\n（`def` 定義了一個名為 `http_error` 的函式，`return` 把結果回傳出去。例如 `http_error(404)` 會得到 `\"Not found\"`。）\n\n這裡有兩個特別的寫法：`|` 表示「或」，所以 `401 | 403` 代表狀態碼是 401 或 403 都符合；最後的 `_` 是「萬用字元」，任何值都符合，所以前面的 `case` 都不符合時，就會執行它。如果沒有寫 `case _`，而且所有的 `case` 都不符合，`match` 就什麼都不做。\n\nPython 的 `for` 陳述式和其他一些程式語言不太一樣。有些語言的 `for` 只能走過一串等差的數字，有些則要使用者自己設定每一步怎麼走、何時停止。Python 的 `for` 則是依序走過任何序列（例如 list 或字串）中的每個元素，順序和元素在序列中出現的順序相同：\n\n```python\n>>> # 測量一些字串的長度：\n>>> words = ['cat', 'window', 'defenestrate']\n>>> for w in words:\n...     print(w, len(w))\n...\ncat 3\nwindow 6\ndefenestrate 12\n```\n\n每一輪迴圈，變數 `w` 會依序代表 list 中的下一個元素，直到所有元素都走過為止。`for` 也可以走過字串，這時每一輪取出的是一個字元。\n\n在走過一個集合的同時修改它的內容，很難得到想要的結果。例如，想用迴圈刪掉 list 中所有的 2（`remove(x)` 會刪除 list 中第一個等於 x 的元素）：\n\n```python\n>>> nums = [1, 2, 2, 3]\n>>> for n in nums:\n...     if n == 2:\n...         nums.remove(n)\n...\n>>> nums\n[1, 2, 3]\n```\n\n結果還留下一個 2。因為刪掉第一個 2 之後，後面的元素都往前移了一格，迴圈接著看的是下一個位置，於是跳過了第二個 2。比較直觀的做法有兩種：走過這個集合的複本（`nums[:]` 會建立一份 list 的複本），或者建立一個新的集合：\n\n```python\n# 做法一：走過複本，修改原本的 list\nfor n in nums[:]:\n    if n == 2:\n        nums.remove(n)\n\n# 做法二：建立一個新的 list，只放入要保留的元素\nkept = []\nfor n in nums:\n    if n != 2:\n        kept.append(n)\n```\n\n（`append(x)` 會在 list 的尾端加入 x。）",
    "html": "<p>最常見的陳述式大概就是 <code>if</code>。例如：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; x = int(input(&quot;Please enter an integer: &quot;))\nPlease enter an integer: 42\n&gt;&gt;&gt; if x &lt; 0:\n...     x = 0\n...     print('Negative changed to zero')\n... elif x == 0:\n...     print('Zero')\n... elif x == 1:\n...     print('Single')\n... else:\n...     print('More')\n...\nMore\n</code></pre>\n<p>（<code>input()</code> 會顯示提示文字並等待使用者輸入，<code>int()</code> 把輸入的文字轉換成整數。這裡使用者輸入了 42。）</p>\n<p><code>if</code> 陳述式中可以有零個或多個 <code>elif</code>，<code>else</code> 也不是必要的。<code>elif</code> 是「else if」的縮寫，用來避免過多層的縮排。Python 會從上到下依序檢查條件，執行<strong>第一個</strong>成立的條件底下的程式，其餘的就跳過。一連串的 <code>if … elif … elif …</code> 可以取代其他程式語言中的 <code>switch</code> 或 <code>case</code> 陳述式。</p>\n<p>如果要把同一個值和好幾個固定的值比較，也可以使用 <code>match</code> 陳述式。<code>match</code> 會拿一個值，依序和每個 <code>case</code> 後面的「模式」比較，只執行<strong>第一個</strong>符合的 <code>case</code>：</p>\n<pre><code class=\"language-python\">def http_error(status):\n    match status:\n        case 400:\n            return &quot;Bad request&quot;\n        case 404:\n            return &quot;Not found&quot;\n        case 401 | 403:\n            return &quot;Not allowed&quot;\n        case _:\n            return &quot;Something's wrong with the internet&quot;\n</code></pre>\n<p>（<code>def</code> 定義了一個名為 <code>http_error</code> 的函式，<code>return</code> 把結果回傳出去。例如 <code>http_error(404)</code> 會得到 <code>\"Not found\"</code>。）</p>\n<p>這裡有兩個特別的寫法：<code>|</code> 表示「或」，所以 <code>401 | 403</code> 代表狀態碼是 401 或 403 都符合；最後的 <code>_</code> 是「萬用字元」，任何值都符合，所以前面的 <code>case</code> 都不符合時，就會執行它。如果沒有寫 <code>case _</code>，而且所有的 <code>case</code> 都不符合，<code>match</code> 就什麼都不做。</p>\n<p>Python 的 <code>for</code> 陳述式和其他一些程式語言不太一樣。有些語言的 <code>for</code> 只能走過一串等差的數字，有些則要使用者自己設定每一步怎麼走、何時停止。Python 的 <code>for</code> 則是依序走過任何序列（例如 list 或字串）中的每個元素，順序和元素在序列中出現的順序相同：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; # 測量一些字串的長度：\n&gt;&gt;&gt; words = ['cat', 'window', 'defenestrate']\n&gt;&gt;&gt; for w in words:\n...     print(w, len(w))\n...\ncat 3\nwindow 6\ndefenestrate 12\n</code></pre>\n<p>每一輪迴圈，變數 <code>w</code> 會依序代表 list 中的下一個元素，直到所有元素都走過為止。<code>for</code> 也可以走過字串，這時每一輪取出的是一個字元。</p>\n<p>在走過一個集合的同時修改它的內容，很難得到想要的結果。例如，想用迴圈刪掉 list 中所有的 2（<code>remove(x)</code> 會刪除 list 中第一個等於 x 的元素）：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; nums = [1, 2, 2, 3]\n&gt;&gt;&gt; for n in nums:\n...     if n == 2:\n...         nums.remove(n)\n...\n&gt;&gt;&gt; nums\n[1, 2, 3]\n</code></pre>\n<p>結果還留下一個 2。因為刪掉第一個 2 之後，後面的元素都往前移了一格，迴圈接著看的是下一個位置，於是跳過了第二個 2。比較直觀的做法有兩種：走過這個集合的複本（<code>nums[:]</code> 會建立一份 list 的複本），或者建立一個新的集合：</p>\n<pre><code class=\"language-python\"># 做法一：走過複本，修改原本的 list\nfor n in nums[:]:\n    if n == 2:\n        nums.remove(n)\n\n# 做法二：建立一個新的 list，只放入要保留的元素\nkept = []\nfor n in nums:\n    if n != 2:\n        kept.append(n)\n</code></pre>\n<p>（<code>append(x)</code> 會在 list 的尾端加入 x。）</p>"
   },
   {
    "unit": 2,
    "name": "range() 函式",
    "title": "單元二：range() 函式",
    "md": "如果需要走過一串數字，內建的 `range()` 函式很方便，它會產生一個等差數列：\n\n```python\n>>> for i in range(5):\n...     print(i)\n...\n0\n1\n2\n3\n4\n```\n\n給定的結束值永遠不會出現在產生的數列中。`range(10)` 會產生 10 個數字，也就是 0 到 9，剛好是一個長度為 10 的序列中每個元素的索引。`range` 也可以從其他數字開始，或指定不同的間隔（稱為 step，可以是負數）：\n\n```python\n>>> list(range(5, 10))\n[5, 6, 7, 8, 9]\n>>> list(range(0, 10, 3))\n[0, 3, 6, 9]\n>>> list(range(-10, -100, -30))\n[-10, -40, -70]\n```\n\n間隔是負數時，數列會往下數，這時起點要比結束值大；結束值一樣不會被包含。如果起點、結束值和間隔的方向對不上，`range` 不會出錯，而是產生一個空的數列：\n\n```python\n>>> list(range(10, 0, -2))   # 從 10 往下數，不包含 0\n[10, 8, 6, 4, 2]\n>>> list(range(5, 2))        # 間隔預設是 1，但 5 已經比 2 大\n[]\n>>> list(range(0, 10, -1))   # 往下數，卻永遠到不了 10\n[]\n```\n\n如果要走過一個序列的索引，可以把 `range()` 和 `len()` 搭配使用：\n\n```python\n>>> a = ['Mary', 'had', 'a', 'little', 'lamb']\n>>> for i in range(len(a)):\n...     print(i, a[i])\n...\n0 Mary\n1 had\n2 a\n3 little\n4 lamb\n```\n\n如果直接印出一個 range，會看到奇怪的結果：\n\n```python\n>>> range(10)\nrange(0, 10)\n```\n\n在很多情況下，`range()` 回傳的物件用起來很像 list，但它其實不是 list。它是一個在被走過時，才依序提供數列中每一個數字的物件；它不會真的建立一個完整的 list，這樣可以節省記憶體空間。所以上面的例子要用 `list()` 把它轉換成 list，才看得到裡面所有的數字。\n\n這種可以依序取出項目、直到取完為止的物件，稱為「可疊代物件」（iterable）。`for` 陳述式就是一種會從可疊代物件中依序取出項目的結構。另一個使用可疊代物件的例子是 `sum()` 函式，它會把所有項目加總：\n\n```python\n>>> sum(range(4))  # 0 + 1 + 2 + 3\n6\n```\n\n### for 和 while 的差別\n\n`for` 和 `while` 都可以重複執行程式，差別在於**什麼時候停**。`for` 會走過一個事先就存在的序列或可疊代物件，全部取完就結束，所以重複的次數在開始前就決定了。`while` 則不需要序列：它在每一輪開始前檢查條件，條件成立就繼續，不成立就停止，所以要實際跑了才知道會重複幾次。\n\n同樣是印出 0 到 4，兩種寫法如下：\n\n```python\nfor i in range(5):     # range 產生 0 到 4，for 依序取出\n    print(i)\n\ni = 0                  # while：自己設定起點\nwhile i < 5:           # 自己寫停止條件\n    print(i)\n    i = i + 1          # 自己更新變數\n```\n\n兩段的結果相同，但 `while` 要自己負責三件事：設定起點、寫出條件、在每一輪更新變數。如果忘了寫 `i = i + 1`，`i` 永遠是 0，條件永遠成立，迴圈就永遠不會停。\n\n一般來說，知道要走過哪些元素，或要重複固定的次數時，用 `for` 比較簡單，也比較不容易出錯；不知道要重複幾次，只知道「在什麼情況下要停」時（例如「找到為止」），才用 `while`。",
    "html": "<p>如果需要走過一串數字，內建的 <code>range()</code> 函式很方便，它會產生一個等差數列：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; for i in range(5):\n...     print(i)\n...\n0\n1\n2\n3\n4\n</code></pre>\n<p>給定的結束值永遠不會出現在產生的數列中。<code>range(10)</code> 會產生 10 個數字，也就是 0 到 9，剛好是一個長度為 10 的序列中每個元素的索引。<code>range</code> 也可以從其他數字開始，或指定不同的間隔（稱為 step，可以是負數）：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; list(range(5, 10))\n[5, 6, 7, 8, 9]\n&gt;&gt;&gt; list(range(0, 10, 3))\n[0, 3, 6, 9]\n&gt;&gt;&gt; list(range(-10, -100, -30))\n[-10, -40, -70]\n</code></pre>\n<p>間隔是負數時，數列會往下數，這時起點要比結束值大；結束值一樣不會被包含。如果起點、結束值和間隔的方向對不上，<code>range</code> 不會出錯，而是產生一個空的數列：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; list(range(10, 0, -2))   # 從 10 往下數，不包含 0\n[10, 8, 6, 4, 2]\n&gt;&gt;&gt; list(range(5, 2))        # 間隔預設是 1，但 5 已經比 2 大\n[]\n&gt;&gt;&gt; list(range(0, 10, -1))   # 往下數，卻永遠到不了 10\n[]\n</code></pre>\n<p>如果要走過一個序列的索引，可以把 <code>range()</code> 和 <code>len()</code> 搭配使用：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; a = ['Mary', 'had', 'a', 'little', 'lamb']\n&gt;&gt;&gt; for i in range(len(a)):\n...     print(i, a[i])\n...\n0 Mary\n1 had\n2 a\n3 little\n4 lamb\n</code></pre>\n<p>如果直接印出一個 range，會看到奇怪的結果：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; range(10)\nrange(0, 10)\n</code></pre>\n<p>在很多情況下，<code>range()</code> 回傳的物件用起來很像 list，但它其實不是 list。它是一個在被走過時，才依序提供數列中每一個數字的物件；它不會真的建立一個完整的 list，這樣可以節省記憶體空間。所以上面的例子要用 <code>list()</code> 把它轉換成 list，才看得到裡面所有的數字。</p>\n<p>這種可以依序取出項目、直到取完為止的物件，稱為「可疊代物件」（iterable）。<code>for</code> 陳述式就是一種會從可疊代物件中依序取出項目的結構。另一個使用可疊代物件的例子是 <code>sum()</code> 函式，它會把所有項目加總：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; sum(range(4))  # 0 + 1 + 2 + 3\n6\n</code></pre>\n<h3>for 和 while 的差別</h3>\n<p><code>for</code> 和 <code>while</code> 都可以重複執行程式，差別在於<strong>什麼時候停</strong>。<code>for</code> 會走過一個事先就存在的序列或可疊代物件，全部取完就結束，所以重複的次數在開始前就決定了。<code>while</code> 則不需要序列：它在每一輪開始前檢查條件，條件成立就繼續，不成立就停止，所以要實際跑了才知道會重複幾次。</p>\n<p>同樣是印出 0 到 4，兩種寫法如下：</p>\n<pre><code class=\"language-python\">for i in range(5):     # range 產生 0 到 4，for 依序取出\n    print(i)\n\ni = 0                  # while：自己設定起點\nwhile i &lt; 5:           # 自己寫停止條件\n    print(i)\n    i = i + 1          # 自己更新變數\n</code></pre>\n<p>兩段的結果相同，但 <code>while</code> 要自己負責三件事：設定起點、寫出條件、在每一輪更新變數。如果忘了寫 <code>i = i + 1</code>，<code>i</code> 永遠是 0，條件永遠成立，迴圈就永遠不會停。</p>\n<p>一般來說，知道要走過哪些元素，或要重複固定的次數時，用 <code>for</code> 比較簡單，也比較不容易出錯；不知道要重複幾次，只知道「在什麼情況下要停」時（例如「找到為止」），才用 <code>while</code>。</p>"
   },
   {
    "unit": 3,
    "name": "break 與 continue",
    "title": "單元三：break 與 continue",
    "md": "`break` 陳述式會立刻結束**包含它的最內層**的 `for` 或 `while` 迴圈。下面的例子有兩層迴圈：外層讓 `n` 從 2 走到 9，內層讓 `x` 從 2 走到 `n-1`，找出 `n` 的第一個因數：\n\n```python\n>>> for n in range(2, 10):\n...     for x in range(2, n):\n...         if n % x == 0:\n...             print(n, 'equals', x, '*', n//x)\n...             break\n...\n4 equals 2 * 2\n6 equals 2 * 3\n8 equals 2 * 4\n9 equals 3 * 3\n```\n\n找到第一個因數後，`break` 只會結束內層的 `for x` 迴圈，外層的 `for n` 迴圈會繼續處理下一個 `n`。所以每個數字最多只印出一行。2、3、5、7 沒有找到因數，因此沒有印出任何東西。\n\n`continue` 陳述式則是跳過這一輪剩下的程式，直接進入迴圈的下一輪：\n\n```python\n>>> for num in range(2, 10):\n...     if num % 2 == 0:\n...         print(\"Found an even number\", num)\n...         continue\n...     print(\"Found an odd number\", num)\n...\nFound an even number 2\nFound an odd number 3\nFound an even number 4\nFound an odd number 5\nFound an even number 6\nFound an odd number 7\nFound an even number 8\nFound an odd number 9\n```\n\n當 `num` 是偶數時，印出「even」之後就執行 `continue`，所以不會執行最後一行的「odd」；當 `num` 是奇數時，`if` 的條件不成立，就直接執行最後一行。\n\n`break` 也常和 `while True` 一起使用。`while True` 並不是另一種迴圈，它就是一般的 `while`，只是條件直接寫成 `True`。`True` 永遠成立，所以每一輪開頭的檢查永遠會通過，迴圈本身不會停下來，必須靠迴圈裡的 `break` 來結束。\n\n例如，找出第一個平方大於 50 的數。下面兩種寫法的結果相同：\n\n```python\n>>> n = 1                    # 寫法一：停止條件寫在 while 後面\n>>> while n * n <= 50:\n...     n = n + 1\n...\n>>> print(n, n * n)\n8 64\n\n>>> n = 1                    # 寫法二：while True，停止條件寫在迴圈裡面\n>>> while True:\n...     if n * n > 50:\n...         break\n...     n = n + 1\n...\n>>> print(n, n * n)\n8 64\n```\n\n兩種寫法的差別在於停止條件寫在哪裡，而且兩個條件剛好相反：寫法一寫的是「什麼時候**繼續**」（`n * n <= 50`），寫法二寫的是「什麼時候**停**」（`n * n > 50`）。\n\n當程式必須「先做一次，才知道要不要停」時，`while True` 特別好用。例如，請使用者輸入，直到輸入正確為止：\n\n```python\nwhile True:\n    reply = input('請輸入 yes 或 no：')\n    if reply == 'yes' or reply == 'no':\n        break\n    print('輸入錯誤，請再試一次')\n```\n\n使用者還沒輸入之前，沒有任何東西可以判斷，所以很難把條件寫在 `while` 後面；用 `while True` 就可以先讓使用者輸入，再決定要不要停。（`or` 表示「或」，兩個條件只要有一個成立，整個條件就成立。）要小心的是，如果迴圈裡的 `break` 永遠不會被執行到，迴圈就會一直跑下去，程式會卡住。\n\n和 `break` 一樣，`continue` 也只影響**包含它的最內層**迴圈。在下面的兩層迴圈中，`continue` 只會跳過內層這一輪剩下的程式，外層迴圈照常進行：\n\n```python\n>>> for i in range(1, 4):\n...     for j in range(1, 4):\n...         if j == i:\n...             continue\n...         print(i, j)\n...\n1 2\n1 3\n2 1\n2 3\n3 1\n3 2\n```\n\n（當 `i` 和 `j` 相同時，`continue` 跳過了 `print`，所以 1 1、2 2、3 3 沒有被印出來。）",
    "html": "<p><code>break</code> 陳述式會立刻結束<strong>包含它的最內層</strong>的 <code>for</code> 或 <code>while</code> 迴圈。下面的例子有兩層迴圈：外層讓 <code>n</code> 從 2 走到 9，內層讓 <code>x</code> 從 2 走到 <code>n-1</code>，找出 <code>n</code> 的第一個因數：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; for n in range(2, 10):\n...     for x in range(2, n):\n...         if n % x == 0:\n...             print(n, 'equals', x, '*', n//x)\n...             break\n...\n4 equals 2 * 2\n6 equals 2 * 3\n8 equals 2 * 4\n9 equals 3 * 3\n</code></pre>\n<p>找到第一個因數後，<code>break</code> 只會結束內層的 <code>for x</code> 迴圈，外層的 <code>for n</code> 迴圈會繼續處理下一個 <code>n</code>。所以每個數字最多只印出一行。2、3、5、7 沒有找到因數，因此沒有印出任何東西。</p>\n<p><code>continue</code> 陳述式則是跳過這一輪剩下的程式，直接進入迴圈的下一輪：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; for num in range(2, 10):\n...     if num % 2 == 0:\n...         print(&quot;Found an even number&quot;, num)\n...         continue\n...     print(&quot;Found an odd number&quot;, num)\n...\nFound an even number 2\nFound an odd number 3\nFound an even number 4\nFound an odd number 5\nFound an even number 6\nFound an odd number 7\nFound an even number 8\nFound an odd number 9\n</code></pre>\n<p>當 <code>num</code> 是偶數時，印出「even」之後就執行 <code>continue</code>，所以不會執行最後一行的「odd」；當 <code>num</code> 是奇數時，<code>if</code> 的條件不成立，就直接執行最後一行。</p>\n<p><code>break</code> 也常和 <code>while True</code> 一起使用。<code>while True</code> 並不是另一種迴圈，它就是一般的 <code>while</code>，只是條件直接寫成 <code>True</code>。<code>True</code> 永遠成立，所以每一輪開頭的檢查永遠會通過，迴圈本身不會停下來，必須靠迴圈裡的 <code>break</code> 來結束。</p>\n<p>例如，找出第一個平方大於 50 的數。下面兩種寫法的結果相同：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; n = 1                    # 寫法一：停止條件寫在 while 後面\n&gt;&gt;&gt; while n * n &lt;= 50:\n...     n = n + 1\n...\n&gt;&gt;&gt; print(n, n * n)\n8 64\n\n&gt;&gt;&gt; n = 1                    # 寫法二：while True，停止條件寫在迴圈裡面\n&gt;&gt;&gt; while True:\n...     if n * n &gt; 50:\n...         break\n...     n = n + 1\n...\n&gt;&gt;&gt; print(n, n * n)\n8 64\n</code></pre>\n<p>兩種寫法的差別在於停止條件寫在哪裡，而且兩個條件剛好相反：寫法一寫的是「什麼時候<strong>繼續</strong>」（<code>n * n &lt;= 50</code>），寫法二寫的是「什麼時候<strong>停</strong>」（<code>n * n &gt; 50</code>）。</p>\n<p>當程式必須「先做一次，才知道要不要停」時，<code>while True</code> 特別好用。例如，請使用者輸入，直到輸入正確為止：</p>\n<pre><code class=\"language-python\">while True:\n    reply = input('請輸入 yes 或 no：')\n    if reply == 'yes' or reply == 'no':\n        break\n    print('輸入錯誤，請再試一次')\n</code></pre>\n<p>使用者還沒輸入之前，沒有任何東西可以判斷，所以很難把條件寫在 <code>while</code> 後面；用 <code>while True</code> 就可以先讓使用者輸入，再決定要不要停。（<code>or</code> 表示「或」，兩個條件只要有一個成立，整個條件就成立。）要小心的是，如果迴圈裡的 <code>break</code> 永遠不會被執行到，迴圈就會一直跑下去，程式會卡住。</p>\n<p>和 <code>break</code> 一樣，<code>continue</code> 也只影響<strong>包含它的最內層</strong>迴圈。在下面的兩層迴圈中，<code>continue</code> 只會跳過內層這一輪剩下的程式，外層迴圈照常進行：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; for i in range(1, 4):\n...     for j in range(1, 4):\n...         if j == i:\n...             continue\n...         print(i, j)\n...\n1 2\n1 3\n2 1\n2 3\n3 1\n3 2\n</code></pre>\n<p>（當 <code>i</code> 和 <code>j</code> 相同時，<code>continue</code> 跳過了 <code>print</code>，所以 1 1、2 2、3 3 沒有被印出來。）</p>"
   },
   {
    "unit": 4,
    "name": "迴圈的 else 子句與 pass",
    "title": "單元四：迴圈的 else 子句與 pass",
    "md": "在 `for` 或 `while` 迴圈中，`break` 可以和一個 `else` 子句搭配。如果迴圈從頭到尾跑完，都沒有執行到 `break`，就會執行 `else` 子句：\n\n- 在 `for` 迴圈中，`else` 子句會在走完最後一個元素後執行。\n- 在 `while` 迴圈中，`else` 子句會在迴圈條件變成不成立之後執行。\n- 不論哪一種迴圈，只要是被 `break` 結束的，就**不會**執行 `else` 子句。\n\n下面的 `for` 迴圈用來找出質數，示範了這種用法：\n\n```python\n>>> for n in range(2, 10):\n...     for x in range(2, n):\n...         if n % x == 0:\n...             print(n, 'equals', x, '*', n//x)\n...             break\n...     else:\n...         # 迴圈跑完了，但沒有找到因數\n...         print(n, 'is a prime number')\n...\n2 is a prime number\n3 is a prime number\n4 equals 2 * 2\n5 is a prime number\n6 equals 2 * 3\n7 is a prime number\n8 equals 2 * 4\n9 equals 3 * 3\n```\n\n（沒錯，這段程式碼是正確的。請仔細看縮排：這個 `else` 屬於內層的 `for` 迴圈，**不是** `if` 陳述式。）\n\n當 `n` 是 2 時，`range(2, 2)` 沒有任何數字，內層迴圈一次都沒有執行，當然也沒有遇到 `break`，所以會執行 `else`，印出 2 是質數。\n\n`while` 迴圈的 `else` 也是同樣的規則：條件變成不成立、迴圈自然結束時，才會執行 `else`；如果是被 `break` 結束的，就不會執行。下面的程式在 list 中尋找某個值：\n\n```python\n>>> nums = [3, 8, 5]\n>>> i = 0\n>>> while i < len(nums):\n...     if nums[i] == 5:\n...         print('Found 5 at index', i)\n...         break\n...     i = i + 1\n... else:\n...     print('5 is not in the list')\n...\nFound 5 at index 2\n```\n\n如果把 `nums` 改成 `[3, 8, 4]`，迴圈會一直執行到 `i` 等於 3，條件 `i < len(nums)` 不再成立，迴圈自然結束，這時就會執行 `else`，印出 `5 is not in the list`。\n\n理解這個 `else` 的一種方式，是把它想成和迴圈裡的 `if` 配對。迴圈執行時，會一次又一次地檢查裡面的 `if`，就像一連串的 if/if/if…，最後才接著 else。只要其中有一次條件成立，就會執行 `break`，跳過 else；如果條件從來都沒有成立，迴圈結束後就會執行 else。\n\n最後介紹 `pass` 陳述式。`pass` 什麼事都不做。當語法上需要寫一個陳述式，但程式其實不需要執行任何動作時，就可以使用它。`if`、`for`、`while` 等的底下，至少要有一行縮排的陳述式，不能是空的；註解會被 Python 忽略，不算陳述式，所以底下只寫註解也會出錯。例如：\n\n```python\n>>> while True:\n...     pass  # 什麼都不做，一直等到使用者按下 Ctrl+C 中斷\n...\n```\n\n`pass` 也常用來當作「預留位置」：在撰寫新的程式時，可以先把條件判斷或函式的主體寫成 `pass`，讓程式能先正常執行，之後再回來補上真正的內容。Python 執行時會直接忽略 `pass`：\n\n```python\n>>> if x < 0:\n...     pass   # 之後再補上處理負數的程式\n... else:\n...     print('Non-negative')\n...\n```",
    "html": "<p>在 <code>for</code> 或 <code>while</code> 迴圈中，<code>break</code> 可以和一個 <code>else</code> 子句搭配。如果迴圈從頭到尾跑完，都沒有執行到 <code>break</code>，就會執行 <code>else</code> 子句：</p>\n<ul>\n<li>在 <code>for</code> 迴圈中，<code>else</code> 子句會在走完最後一個元素後執行。</li>\n<li>在 <code>while</code> 迴圈中，<code>else</code> 子句會在迴圈條件變成不成立之後執行。</li>\n<li>不論哪一種迴圈，只要是被 <code>break</code> 結束的，就<strong>不會</strong>執行 <code>else</code> 子句。</li>\n</ul>\n<p>下面的 <code>for</code> 迴圈用來找出質數，示範了這種用法：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; for n in range(2, 10):\n...     for x in range(2, n):\n...         if n % x == 0:\n...             print(n, 'equals', x, '*', n//x)\n...             break\n...     else:\n...         # 迴圈跑完了，但沒有找到因數\n...         print(n, 'is a prime number')\n...\n2 is a prime number\n3 is a prime number\n4 equals 2 * 2\n5 is a prime number\n6 equals 2 * 3\n7 is a prime number\n8 equals 2 * 4\n9 equals 3 * 3\n</code></pre>\n<p>（沒錯，這段程式碼是正確的。請仔細看縮排：這個 <code>else</code> 屬於內層的 <code>for</code> 迴圈，<strong>不是</strong> <code>if</code> 陳述式。）</p>\n<p>當 <code>n</code> 是 2 時，<code>range(2, 2)</code> 沒有任何數字，內層迴圈一次都沒有執行，當然也沒有遇到 <code>break</code>，所以會執行 <code>else</code>，印出 2 是質數。</p>\n<p><code>while</code> 迴圈的 <code>else</code> 也是同樣的規則：條件變成不成立、迴圈自然結束時，才會執行 <code>else</code>；如果是被 <code>break</code> 結束的，就不會執行。下面的程式在 list 中尋找某個值：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; nums = [3, 8, 5]\n&gt;&gt;&gt; i = 0\n&gt;&gt;&gt; while i &lt; len(nums):\n...     if nums[i] == 5:\n...         print('Found 5 at index', i)\n...         break\n...     i = i + 1\n... else:\n...     print('5 is not in the list')\n...\nFound 5 at index 2\n</code></pre>\n<p>如果把 <code>nums</code> 改成 <code>[3, 8, 4]</code>，迴圈會一直執行到 <code>i</code> 等於 3，條件 <code>i &lt; len(nums)</code> 不再成立，迴圈自然結束，這時就會執行 <code>else</code>，印出 <code>5 is not in the list</code>。</p>\n<p>理解這個 <code>else</code> 的一種方式，是把它想成和迴圈裡的 <code>if</code> 配對。迴圈執行時，會一次又一次地檢查裡面的 <code>if</code>，就像一連串的 if/if/if…，最後才接著 else。只要其中有一次條件成立，就會執行 <code>break</code>，跳過 else；如果條件從來都沒有成立，迴圈結束後就會執行 else。</p>\n<p>最後介紹 <code>pass</code> 陳述式。<code>pass</code> 什麼事都不做。當語法上需要寫一個陳述式，但程式其實不需要執行任何動作時，就可以使用它。<code>if</code>、<code>for</code>、<code>while</code> 等的底下，至少要有一行縮排的陳述式，不能是空的；註解會被 Python 忽略，不算陳述式，所以底下只寫註解也會出錯。例如：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; while True:\n...     pass  # 什麼都不做，一直等到使用者按下 Ctrl+C 中斷\n...\n</code></pre>\n<p><code>pass</code> 也常用來當作「預留位置」：在撰寫新的程式時，可以先把條件判斷或函式的主體寫成 <code>pass</code>，讓程式能先正常執行，之後再回來補上真正的內容。Python 執行時會直接忽略 <code>pass</code>：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; if x &lt; 0:\n...     pass   # 之後再補上處理負數的程式\n... else:\n...     print('Non-negative')\n...\n</code></pre>"
   }
  ],
  "attribution_html": "<p>本文本改寫自 Python 官方說明文件臺灣繁體中文版〈4. 深入了解流程控制〉（Python 3.14 教學，https://docs.python.org/zh-tw/3.14/tutorial/controlflow.html ）。Copyright © 2001 Python Software Foundation，依 Python Software Foundation License Version 2 授權使用；文件中的範例程式碼另依 Zero-Clause BSD 授權。</p>",
  "attribution_md": "本文本改寫自 Python 官方說明文件臺灣繁體中文版〈4. 深入了解流程控制〉（Python 3.14 教學，https://docs.python.org/zh-tw/3.14/tutorial/controlflow.html ）。Copyright © 2001 Python Software Foundation，依 Python Software Foundation License Version 2 授權使用；文件中的範例程式碼另依 Zero-Clause BSD 授權。"
 }
};
window.OUTLINES = {
 "A": [
  {
   "title": "單元一：數字與變數",
   "md": "- Python 的互動模式可以當計算機：輸入運算式就會顯示結果。`+ - * /` 是加減乘除，先乘除、後加減，括號可以改變計算順序，例如 `50 - 5*6` 是 20。\n- 沒有小數點的數字是整數（`int`），有小數點的是浮點數（`float`）。`/` 的結果一律是浮點數，例如 `8 / 5` 是 1.6；整數和浮點數一起計算時，整數會先轉成浮點數，結果也是浮點數。\n- `//` 取整數的商，`%` 取餘數，例如 `17 // 3` 是 5、`17 % 3` 是 2；兩者永遠滿足「商 × 除數 + 餘數 = 原數」。\n- `//` 的正式名稱是下取整除法：取「小於或等於」真正商數的最大整數，而不是直接刪掉小數。正數時兩種說法結果相同，負數時就不同：`-17 // 3` 是 -6，`-17 % 3` 是 1。\n- `**` 是次方，例如 `2 ** 7` 是 128。`**` 比負號先算，所以 `-3**2` 是 -9；要得到 9 必須寫成 `(-3)**2`。\n- `=` 把值存進變數，賦值本身不會顯示任何結果；使用還沒賦值的變數會出現 `NameError`。\n- 在互動模式中，最後一個顯示出來的運算結果會自動存進變數 `_`，方便接著計算；`round(x, 2)` 把 x 四捨五入到小數第二位。\n- `_` 只用來讀取：自己對它賦值會建立一個同名的一般變數，之後它就不會再自動更新。`_` 只在互動模式中有這個功能。",
   "html": "<ul>\n<li>Python 的互動模式可以當計算機：輸入運算式就會顯示結果。<code>+ - * /</code> 是加減乘除，先乘除、後加減，括號可以改變計算順序，例如 <code>50 - 5*6</code> 是 20。</li>\n<li>沒有小數點的數字是整數（<code>int</code>），有小數點的是浮點數（<code>float</code>）。<code>/</code> 的結果一律是浮點數，例如 <code>8 / 5</code> 是 1.6；整數和浮點數一起計算時，整數會先轉成浮點數，結果也是浮點數。</li>\n<li><code>//</code> 取整數的商，<code>%</code> 取餘數，例如 <code>17 // 3</code> 是 5、<code>17 % 3</code> 是 2；兩者永遠滿足「商 × 除數 + 餘數 = 原數」。</li>\n<li><code>//</code> 的正式名稱是下取整除法：取「小於或等於」真正商數的最大整數，而不是直接刪掉小數。正數時兩種說法結果相同，負數時就不同：<code>-17 // 3</code> 是 -6，<code>-17 % 3</code> 是 1。</li>\n<li><code>**</code> 是次方，例如 <code>2 ** 7</code> 是 128。<code>**</code> 比負號先算，所以 <code>-3**2</code> 是 -9；要得到 9 必須寫成 <code>(-3)**2</code>。</li>\n<li><code>=</code> 把值存進變數，賦值本身不會顯示任何結果；使用還沒賦值的變數會出現 <code>NameError</code>。</li>\n<li>在互動模式中，最後一個顯示出來的運算結果會自動存進變數 <code>_</code>，方便接著計算；<code>round(x, 2)</code> 把 x 四捨五入到小數第二位。</li>\n<li><code>_</code> 只用來讀取：自己對它賦值會建立一個同名的一般變數，之後它就不會再自動更新。<code>_</code> 只在互動模式中有這個功能。</li>\n</ul>"
  },
  {
   "title": "單元二：字串",
   "md": "- 字串（`str`）是用單引號或雙引號包起來的文字，兩種引號效果相同；用引號包起來的數字也是字串，例如 `'1975'`。\n- 字串裡要出現引號時，可以在引號前加 `\\` 跳脫（`'doesn\\'t'`），或改用另一種引號包住整個字串（`\"doesn't\"`）。\n- 在互動模式中直接輸入字串，會連同外面的引號一起顯示，`\\n` 也照原樣出現；用 `print()` 印出時會去掉引號，並把特殊字元變成效果：`\\n` 是換行，`\\t` 是跳格。\n- 在第一個引號前加 `r` 是原始字串，裡面的 `\\` 只是一般字元，適合寫 Windows 路徑；但原始字串不能以奇數個 `\\` 結尾，例如 `r'C:\\'` 會出錯。\n- 三個引號（`\"\"\"...\"\"\"` 或 `'''...'''`）可以寫跨行的字串，每行結尾的換行會成為字串的一部分；在行尾加 `\\` 可以不要那個換行。\n- `+` 連接字串，`*` 重複字串，例如 `3 * 'un' + 'ium'` 是 `'unununium'`。\n- 直接寫出來、彼此相鄰的字串會自動連接（`'Py' 'thon'` 是 `'Python'`），常用來把長字串分成幾行寫；變數或運算式不能這樣接，會出現 `SyntaxError`，必須用 `+`。\n- `len()` 回傳字串的長度，也就是字元的數量；`\\n`、`\\t` 這類特殊字元雖然寫成兩個符號，但只算一個字元。",
   "html": "<ul>\n<li>字串（<code>str</code>）是用單引號或雙引號包起來的文字，兩種引號效果相同；用引號包起來的數字也是字串，例如 <code>'1975'</code>。</li>\n<li>字串裡要出現引號時，可以在引號前加 <code>\\</code> 跳脫（<code>'doesn\\'t'</code>），或改用另一種引號包住整個字串（<code>\"doesn't\"</code>）。</li>\n<li>在互動模式中直接輸入字串，會連同外面的引號一起顯示，<code>\\n</code> 也照原樣出現；用 <code>print()</code> 印出時會去掉引號，並把特殊字元變成效果：<code>\\n</code> 是換行，<code>\\t</code> 是跳格。</li>\n<li>在第一個引號前加 <code>r</code> 是原始字串，裡面的 <code>\\</code> 只是一般字元，適合寫 Windows 路徑；但原始字串不能以奇數個 <code>\\</code> 結尾，例如 <code>r'C:\\'</code> 會出錯。</li>\n<li>三個引號（<code>\"\"\"...\"\"\"</code> 或 <code>'''...'''</code>）可以寫跨行的字串，每行結尾的換行會成為字串的一部分；在行尾加 <code>\\</code> 可以不要那個換行。</li>\n<li><code>+</code> 連接字串，<code>*</code> 重複字串，例如 <code>3 * 'un' + 'ium'</code> 是 <code>'unununium'</code>。</li>\n<li>直接寫出來、彼此相鄰的字串會自動連接（<code>'Py' 'thon'</code> 是 <code>'Python'</code>），常用來把長字串分成幾行寫；變數或運算式不能這樣接，會出現 <code>SyntaxError</code>，必須用 <code>+</code>。</li>\n<li><code>len()</code> 回傳字串的長度，也就是字元的數量；<code>\\n</code>、<code>\\t</code> 這類特殊字元雖然寫成兩個符號，但只算一個字元。</li>\n</ul>"
  },
  {
   "title": "單元三：索引與切片",
   "md": "- 字串中每個字元都有一個索引，第一個字元是 0。例如 `word = 'Python'` 時，`word[0]` 是 `'P'`，`word[5]` 是 `'n'`。\n- 負索引從右邊數，最後一個字元是 -1（因為 -0 等於 0），例如 `word[-2]` 是 `'o'`。\n- 切片 `[起點:終點]` 取出一段子字串：起點包含、終點不包含，例如 `word[2:5]` 是 `'tho'`。省略起點代表從開頭，省略終點代表到結尾，正負索引也可以混用。\n- 因為起點包含、終點不包含，`s[:i] + s[i:]` 永遠等於 `s`；兩個索引都是非負數而且在範圍內時，切片長度等於兩者的差。\n- 可以把索引想成字元「之間」的邊界：第一個字元的左邊是 0，n 個字元的字串，最後一個字元的右邊是 n。\n- 單一索引超出範圍會出現 `IndexError`；切片遇到超出範圍的索引不會出錯，只取到存在的部分；起點在終點右邊時，得到空字串。\n- 字串是不可變的（immutable）：對某個位置或某段切片賦值，會出現 `TypeError`。需要不一樣的字串時，要用切片和 `+` 建立新的字串，例如 `'J' + word[1:]` 是 `'Jython'`。\n- 好幾行程式接連改寫同一個變數時，每一行用的都是那個變數當下、已經更新過的值。",
   "html": "<ul>\n<li>字串中每個字元都有一個索引，第一個字元是 0。例如 <code>word = 'Python'</code> 時，<code>word[0]</code> 是 <code>'P'</code>，<code>word[5]</code> 是 <code>'n'</code>。</li>\n<li>負索引從右邊數，最後一個字元是 -1（因為 -0 等於 0），例如 <code>word[-2]</code> 是 <code>'o'</code>。</li>\n<li>切片 <code>[起點:終點]</code> 取出一段子字串：起點包含、終點不包含，例如 <code>word[2:5]</code> 是 <code>'tho'</code>。省略起點代表從開頭，省略終點代表到結尾，正負索引也可以混用。</li>\n<li>因為起點包含、終點不包含，<code>s[:i] + s[i:]</code> 永遠等於 <code>s</code>；兩個索引都是非負數而且在範圍內時，切片長度等於兩者的差。</li>\n<li>可以把索引想成字元「之間」的邊界：第一個字元的左邊是 0，n 個字元的字串，最後一個字元的右邊是 n。</li>\n<li>單一索引超出範圍會出現 <code>IndexError</code>；切片遇到超出範圍的索引不會出錯，只取到存在的部分；起點在終點右邊時，得到空字串。</li>\n<li>字串是不可變的（immutable）：對某個位置或某段切片賦值，會出現 <code>TypeError</code>。需要不一樣的字串時，要用切片和 <code>+</code> 建立新的字串，例如 <code>'J' + word[1:]</code> 是 <code>'Jython'</code>。</li>\n<li>好幾行程式接連改寫同一個變數時，每一行用的都是那個變數當下、已經更新過的值。</li>\n</ul>"
  },
  {
   "title": "單元四：list 與第一個迴圈",
   "md": "- list（串列）用方括號存放多個值，以逗號分隔，每個值稱為元素；元素可以是不同型別，但通常是同一種。\n- list 和字串一樣可以用索引、切片和 `+`：索引回傳一個元素，切片回傳一個新的 list；`+` 也會產生新的 list，原本的 list 不變。\n- list 是可變的（mutable）：可以改掉某個位置的值（例如 `cubes[3] = 64`），也可以用 `append()` 在尾端加入新元素。\n- 單純的賦值不會複製資料：`b = a` 讓兩個變數指向同一個 list，透過其中一個修改，另一個也看得到；切片 `a[:]` 會建立一份複本，修改複本不影響原本的 list。\n- 可以對切片賦值，替換或刪除一段元素，list 的長度會跟著改變，例如 `letters[2:5] = []` 刪掉一段；`letters[:] = []` 會清空整個 list。\n- list 裡可以再放 list，形成巢狀 list：`x[0][1]` 先取外層的元素，再從那個元素裡取。放進去的是原本的 list 本身而不是複本，之後修改原本的 list，從外層也看得到。\n- 多重賦值 `a, b = 0, 1` 讓多個變數同時得到新的值；等號右邊會全部先算完才賦值，所以 `a, b = b, a+b` 裡的 `a+b` 用的是還沒更新的 `a`。\n- `while 條件:` 在條件成立時重複執行。非零的數字、不是空的字串或 list 都算「真」，0 和空的算「假」。比較運算子有 `<`、`>`、`==`、`<=`、`>=`、`!=`；`==` 是比較，一個 `=` 是賦值。\n- 迴圈的主體要縮排，同一組的縮排方式和數量必須一致；在互動模式中，要多按一次 Enter 輸入空行來結束迴圈。\n- `print()` 可以一次印出多個值，字串不帶引號，值之間自動加一個空格；預設在結尾換行，用 `end`（例如 `end=','`）可以改成以其他字串結尾。",
   "html": "<ul>\n<li>list（串列）用方括號存放多個值，以逗號分隔，每個值稱為元素；元素可以是不同型別，但通常是同一種。</li>\n<li>list 和字串一樣可以用索引、切片和 <code>+</code>：索引回傳一個元素，切片回傳一個新的 list；<code>+</code> 也會產生新的 list，原本的 list 不變。</li>\n<li>list 是可變的（mutable）：可以改掉某個位置的值（例如 <code>cubes[3] = 64</code>），也可以用 <code>append()</code> 在尾端加入新元素。</li>\n<li>單純的賦值不會複製資料：<code>b = a</code> 讓兩個變數指向同一個 list，透過其中一個修改，另一個也看得到；切片 <code>a[:]</code> 會建立一份複本，修改複本不影響原本的 list。</li>\n<li>可以對切片賦值，替換或刪除一段元素，list 的長度會跟著改變，例如 <code>letters[2:5] = []</code> 刪掉一段；<code>letters[:] = []</code> 會清空整個 list。</li>\n<li>list 裡可以再放 list，形成巢狀 list：<code>x[0][1]</code> 先取外層的元素，再從那個元素裡取。放進去的是原本的 list 本身而不是複本，之後修改原本的 list，從外層也看得到。</li>\n<li>多重賦值 <code>a, b = 0, 1</code> 讓多個變數同時得到新的值；等號右邊會全部先算完才賦值，所以 <code>a, b = b, a+b</code> 裡的 <code>a+b</code> 用的是還沒更新的 <code>a</code>。</li>\n<li><code>while 條件:</code> 在條件成立時重複執行。非零的數字、不是空的字串或 list 都算「真」，0 和空的算「假」。比較運算子有 <code>&lt;</code>、<code>&gt;</code>、<code>==</code>、<code>&lt;=</code>、<code>&gt;=</code>、<code>!=</code>；<code>==</code> 是比較，一個 <code>=</code> 是賦值。</li>\n<li>迴圈的主體要縮排，同一組的縮排方式和數量必須一致；在互動模式中，要多按一次 Enter 輸入空行來結束迴圈。</li>\n<li><code>print()</code> 可以一次印出多個值，字串不帶引號，值之間自動加一個空格；預設在結尾換行，用 <code>end</code>（例如 <code>end=','</code>）可以改成以其他字串結尾。</li>\n</ul>"
  }
 ],
 "B": [
  {
   "title": "單元一：if 與 for 陳述式",
   "md": "- `if` 後面可以接零個或多個 `elif`（else if 的縮寫），最後的 `else` 也可以不寫。Python 由上到下檢查條件，只執行第一個成立的條件底下的程式，其餘的全部跳過。\n- 一連串的 `if … elif … elif …` 可以取代其他程式語言中的 `switch` 或 `case` 陳述式。\n- `match` 拿一個值，依序和每個 `case` 後面的模式比較，只執行第一個符合的 `case`。\n- 在 `case` 中，`|` 表示「或」（例如 `case 401 | 403`）；`case _` 是萬用字元，任何值都符合。沒有寫 `case _`、而且所有 `case` 都不符合時，`match` 什麼都不做。\n- Python 的 `for` 依序走過序列（例如 list 或字串）中的每個元素，順序和元素在序列中出現的順序相同；走過字串時，每一輪取出一個字元。\n- 一邊走過 list、一邊修改它，很難得到想要的結果。例如用 `remove(x)`（刪除第一個等於 x 的元素）刪掉元素後，後面的元素會往前移，迴圈可能跳過某些元素。\n- 比較直觀的做法有兩種：走過 list 的複本（`nums[:]`）來修改原本的 list，或建立一個新的 list，用 `append()` 只放入要保留的元素。",
   "html": "<ul>\n<li><code>if</code> 後面可以接零個或多個 <code>elif</code>（else if 的縮寫），最後的 <code>else</code> 也可以不寫。Python 由上到下檢查條件，只執行第一個成立的條件底下的程式，其餘的全部跳過。</li>\n<li>一連串的 <code>if … elif … elif …</code> 可以取代其他程式語言中的 <code>switch</code> 或 <code>case</code> 陳述式。</li>\n<li><code>match</code> 拿一個值，依序和每個 <code>case</code> 後面的模式比較，只執行第一個符合的 <code>case</code>。</li>\n<li>在 <code>case</code> 中，<code>|</code> 表示「或」（例如 <code>case 401 | 403</code>）；<code>case _</code> 是萬用字元，任何值都符合。沒有寫 <code>case _</code>、而且所有 <code>case</code> 都不符合時，<code>match</code> 什麼都不做。</li>\n<li>Python 的 <code>for</code> 依序走過序列（例如 list 或字串）中的每個元素，順序和元素在序列中出現的順序相同；走過字串時，每一輪取出一個字元。</li>\n<li>一邊走過 list、一邊修改它，很難得到想要的結果。例如用 <code>remove(x)</code>（刪除第一個等於 x 的元素）刪掉元素後，後面的元素會往前移，迴圈可能跳過某些元素。</li>\n<li>比較直觀的做法有兩種：走過 list 的複本（<code>nums[:]</code>）來修改原本的 list，或建立一個新的 list，用 <code>append()</code> 只放入要保留的元素。</li>\n</ul>"
  },
  {
   "title": "單元二：range() 函式",
   "md": "- `range()` 產生一個等差的整數數列，結束值不會出現在數列中：`range(5)` 是 0 到 4，`range(10)` 剛好是長度 10 的序列所有元素的索引。\n- 可以指定起點和間隔（step），例如 `range(5, 10)` 是 5 到 9，`range(0, 10, 3)` 是 0、3、6、9。\n- 間隔可以是負數，這時數列往下數，起點要比結束值大，結束值一樣不包含，例如 `range(10, 0, -2)` 是 10、8、6、4、2。\n- 起點、結束值和間隔的方向對不上時，不會出錯，而是得到空的數列，例如 `range(5, 2)`。\n- `for i in range(len(a))` 可以走過 list 的索引，再用 `a[i]` 取出元素。\n- range 不是 list：直接顯示 `range(10)` 只會看到 `range(0, 10)`，要用 `list()` 轉換才看得到所有數字。它在被走過時才依序提供每個數字，不會真的建立完整的 list，以節省記憶體。\n- 可以依序取出項目、直到取完為止的物件，稱為可疊代物件（iterable）。`for` 會從可疊代物件中依序取出項目，`sum()` 會把所有項目加總，例如 `sum(range(4))` 是 6。\n- `for` 走過事先存在的序列，取完就結束，重複次數在開始前就決定了；`while` 在每一輪開始前檢查條件，要實際跑了才知道重複幾次。\n- `while` 要自己設定起點、寫出條件、在每一輪更新變數；忘了更新變數，條件會永遠成立，迴圈就不會停。知道要走過哪些元素或重複固定次數時，用 `for` 比較簡單；只知道在什麼情況下要停時，才用 `while`。",
   "html": "<ul>\n<li><code>range()</code> 產生一個等差的整數數列，結束值不會出現在數列中：<code>range(5)</code> 是 0 到 4，<code>range(10)</code> 剛好是長度 10 的序列所有元素的索引。</li>\n<li>可以指定起點和間隔（step），例如 <code>range(5, 10)</code> 是 5 到 9，<code>range(0, 10, 3)</code> 是 0、3、6、9。</li>\n<li>間隔可以是負數，這時數列往下數，起點要比結束值大，結束值一樣不包含，例如 <code>range(10, 0, -2)</code> 是 10、8、6、4、2。</li>\n<li>起點、結束值和間隔的方向對不上時，不會出錯，而是得到空的數列，例如 <code>range(5, 2)</code>。</li>\n<li><code>for i in range(len(a))</code> 可以走過 list 的索引，再用 <code>a[i]</code> 取出元素。</li>\n<li>range 不是 list：直接顯示 <code>range(10)</code> 只會看到 <code>range(0, 10)</code>，要用 <code>list()</code> 轉換才看得到所有數字。它在被走過時才依序提供每個數字，不會真的建立完整的 list，以節省記憶體。</li>\n<li>可以依序取出項目、直到取完為止的物件，稱為可疊代物件（iterable）。<code>for</code> 會從可疊代物件中依序取出項目，<code>sum()</code> 會把所有項目加總，例如 <code>sum(range(4))</code> 是 6。</li>\n<li><code>for</code> 走過事先存在的序列，取完就結束，重複次數在開始前就決定了；<code>while</code> 在每一輪開始前檢查條件，要實際跑了才知道重複幾次。</li>\n<li><code>while</code> 要自己設定起點、寫出條件、在每一輪更新變數；忘了更新變數，條件會永遠成立，迴圈就不會停。知道要走過哪些元素或重複固定次數時，用 <code>for</code> 比較簡單；只知道在什麼情況下要停時，才用 <code>while</code>。</li>\n</ul>"
  },
  {
   "title": "單元三：break 與 continue",
   "md": "- `break` 會立刻結束包含它的最內層 `for` 或 `while` 迴圈；在兩層迴圈中，內層的 `break` 結束內層之後，外層會繼續下一輪。\n- `continue` 跳過這一輪剩下的程式，直接進入同一個迴圈的下一輪；和 `break` 一樣，只影響包含它的最內層迴圈。\n- `while True` 不是另一種迴圈，而是條件寫成 `True` 的一般 `while`：每一輪開頭的檢查永遠通過，迴圈本身不會停，必須靠裡面的 `break` 結束。如果 `break` 永遠不會執行到，程式就會一直跑下去。\n- 同樣的停止規則，可以寫在 `while` 後面，也可以寫成 `while True` 加上 `if … break`。兩種寫法的條件剛好相反：寫在 `while` 後面的是「什麼時候繼續」，寫在 `break` 前面的是「什麼時候停」。\n- 程式必須「先做一次，才知道要不要停」時（例如請使用者輸入，直到輸入正確為止），`while True` 特別好用。`or` 表示「或」，兩個條件有一個成立，整個條件就成立。",
   "html": "<ul>\n<li><code>break</code> 會立刻結束包含它的最內層 <code>for</code> 或 <code>while</code> 迴圈；在兩層迴圈中，內層的 <code>break</code> 結束內層之後，外層會繼續下一輪。</li>\n<li><code>continue</code> 跳過這一輪剩下的程式，直接進入同一個迴圈的下一輪；和 <code>break</code> 一樣，只影響包含它的最內層迴圈。</li>\n<li><code>while True</code> 不是另一種迴圈，而是條件寫成 <code>True</code> 的一般 <code>while</code>：每一輪開頭的檢查永遠通過，迴圈本身不會停，必須靠裡面的 <code>break</code> 結束。如果 <code>break</code> 永遠不會執行到，程式就會一直跑下去。</li>\n<li>同樣的停止規則，可以寫在 <code>while</code> 後面，也可以寫成 <code>while True</code> 加上 <code>if … break</code>。兩種寫法的條件剛好相反：寫在 <code>while</code> 後面的是「什麼時候繼續」，寫在 <code>break</code> 前面的是「什麼時候停」。</li>\n<li>程式必須「先做一次，才知道要不要停」時（例如請使用者輸入，直到輸入正確為止），<code>while True</code> 特別好用。<code>or</code> 表示「或」，兩個條件有一個成立，整個條件就成立。</li>\n</ul>"
  },
  {
   "title": "單元四：迴圈的 else 子句與 pass",
   "md": "- `for` 和 `while` 迴圈都可以接一個 `else` 子句：迴圈從頭到尾跑完、都沒有執行到 `break`，才會執行 `else`；只要是被 `break` 結束的，就不會執行 `else`。\n- `for` 迴圈的 `else` 在走完最後一個元素後執行；`while` 迴圈的 `else` 在條件變成不成立後執行。\n- 迴圈一次都沒有執行（例如 `range(2, 2)` 沒有任何數字），也算沒有遇到 `break`，所以會執行 `else`。\n- `else` 屬於迴圈還是屬於 `if`，由縮排決定：和 `for` 對齊的 `else` 屬於迴圈，意思和 `if` 的 `else` 完全不同。\n- 可以把迴圈的 `else` 想成和迴圈裡的 `if` 配對：迴圈中的 `if` 只要有一次成立，就執行 `break`、跳過 `else`；如果從來沒有成立，迴圈結束後就執行 `else`。\n- `pass` 什麼事都不做，用在語法上需要一個陳述式、但程式不需要任何動作的地方。`if`、`for`、`while` 等的底下至少要有一行陳述式；註解不算陳述式，底下只有註解會出錯。\n- `pass` 也常當作預留位置：寫新程式時，可以先把條件判斷或函式的主體寫成 `pass`，讓程式能先正常執行，之後再補上真正的內容。",
   "html": "<ul>\n<li><code>for</code> 和 <code>while</code> 迴圈都可以接一個 <code>else</code> 子句：迴圈從頭到尾跑完、都沒有執行到 <code>break</code>，才會執行 <code>else</code>；只要是被 <code>break</code> 結束的，就不會執行 <code>else</code>。</li>\n<li><code>for</code> 迴圈的 <code>else</code> 在走完最後一個元素後執行；<code>while</code> 迴圈的 <code>else</code> 在條件變成不成立後執行。</li>\n<li>迴圈一次都沒有執行（例如 <code>range(2, 2)</code> 沒有任何數字），也算沒有遇到 <code>break</code>，所以會執行 <code>else</code>。</li>\n<li><code>else</code> 屬於迴圈還是屬於 <code>if</code>，由縮排決定：和 <code>for</code> 對齊的 <code>else</code> 屬於迴圈，意思和 <code>if</code> 的 <code>else</code> 完全不同。</li>\n<li>可以把迴圈的 <code>else</code> 想成和迴圈裡的 <code>if</code> 配對：迴圈中的 <code>if</code> 只要有一次成立，就執行 <code>break</code>、跳過 <code>else</code>；如果從來沒有成立，迴圈結束後就執行 <code>else</code>。</li>\n<li><code>pass</code> 什麼事都不做，用在語法上需要一個陳述式、但程式不需要任何動作的地方。<code>if</code>、<code>for</code>、<code>while</code> 等的底下至少要有一行陳述式；註解不算陳述式，底下只有註解會出錯。</li>\n<li><code>pass</code> 也常當作預留位置：寫新程式時，可以先把條件判斷或函式的主體寫成 <code>pass</code>，讓程式能先正常執行，之後再補上真正的內容。</li>\n</ul>"
  }
 ]
};
window.ITEMS = {
 "A": [
  {
   "id": "A2",
   "level": 1,
   "primary_unit": 1,
   "units": [
    1
   ],
   "kind": "規則",
   "stem_html": "<p>下列三個運算式的結果，哪一組正確？</p>\n<pre><code class=\"language-python\">-7 // 2\n-7 % 2\n-2 ** 2\n</code></pre>",
   "options": [
    {
     "key": "A",
     "html": "<code>-3</code>、<code>-1</code>、<code>4</code>"
    },
    {
     "key": "B",
     "html": "<code>-4</code>、<code>1</code>、<code>-4</code>"
    },
    {
     "key": "C",
     "html": "<code>-4</code>、<code>-1</code>、<code>-4</code>"
    },
    {
     "key": "D",
     "html": "<code>-3</code>、<code>1</code>、<code>4</code>"
    }
   ],
   "answer": "B"
  },
  {
   "id": "A4",
   "level": 1,
   "primary_unit": 2,
   "units": [
    2
   ],
   "kind": "規則",
   "stem_html": "<p>下列關於字串的敘述，何者正確？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>r'C:\\'</code> 是一個合法的原始字串"
    },
    {
     "key": "B",
     "html": "先執行 <code>prefix = 'Py'</code>，再輸入 <code>prefix 'thon'</code>，會得到 <code>'Python'</code>"
    },
    {
     "key": "C",
     "html": "<code>\"It's\"</code> 和 <code>'It\\'s'</code> 是兩個不同的字串"
    },
    {
     "key": "D",
     "html": "在互動模式中直接輸入 <code>'x\\ny'</code>，會顯示 <code>'x\\ny'</code>；用 <code>print()</code> 印出才會分成兩行"
    }
   ],
   "answer": "D"
  },
  {
   "id": "A6",
   "level": 1,
   "primary_unit": 3,
   "units": [
    3
   ],
   "kind": "規則",
   "stem_html": "<p><code>s = 'abc'</code>，下列哪一個運算式會出現錯誤？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>s[5:]</code>"
    },
    {
     "key": "B",
     "html": "<code>s[-5:2]</code>"
    },
    {
     "key": "C",
     "html": "<code>s[3]</code>"
    },
    {
     "key": "D",
     "html": "<code>s[2:1]</code>"
    }
   ],
   "answer": "C"
  },
  {
   "id": "A8",
   "level": 1,
   "primary_unit": 4,
   "units": [
    4
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">letters = ['a', 'b', 'c', 'd', 'e']\nletters[1:3] = ['X', 'Y', 'Z']\nletters[-1:] = []\nprint(letters, len(letters))\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>['a', 'X', 'Y', 'Z', 'd', 'e'] 6</code>"
    },
    {
     "key": "B",
     "html": "<code>['a', 'X', 'Y', 'd'] 4</code>"
    },
    {
     "key": "C",
     "html": "<code>['X', 'Y', 'Z', 'd'] 4</code>"
    },
    {
     "key": "D",
     "html": "<code>['a', 'X', 'Y', 'Z', 'd'] 5</code>"
    }
   ],
   "answer": "D"
  },
  {
   "id": "A9",
   "level": 2,
   "primary_unit": 3,
   "units": [
    1,
    3
   ],
   "kind": "規則",
   "stem_html": "<pre><code class=\"language-python\">&gt;&gt;&gt; s = '0123456789'\n&gt;&gt;&gt; s[7 // 2 : 7 % 4 * 2]\n</code></pre>\n<p>結果為何？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>'345'</code>"
    },
    {
     "key": "B",
     "html": "<code>'35'</code>"
    },
    {
     "key": "C",
     "html": "<code>'3456'</code>"
    },
    {
     "key": "D",
     "html": "<code>'456'</code>"
    }
   ],
   "answer": "A"
  },
  {
   "id": "A10",
   "level": 2,
   "primary_unit": 4,
   "units": [
    2,
    3,
    4
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">words = ['ab', 'cd']\ncopy = words\ncopy.append(words[0] * 2)\nprint(len(words), words[-1][1:])\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>2 bab</code>"
    },
    {
     "key": "B",
     "html": "<code>3 bab</code>"
    },
    {
     "key": "C",
     "html": "<code>3 abab</code>"
    },
    {
     "key": "D",
     "html": "<code>3 ab</code>"
    }
   ],
   "answer": "B"
  },
  {
   "id": "A12",
   "level": 2,
   "primary_unit": 2,
   "units": [
    2,
    3
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">s = 'ab' * 3\nt = s[1:4] + s[-1]\nprint(t, len(t))\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>babb 4</code>"
    },
    {
     "key": "B",
     "html": "<code>baba 4</code>"
    },
    {
     "key": "C",
     "html": "<code>babab 5</code>"
    },
    {
     "key": "D",
     "html": "<code>bab 3</code>"
    }
   ],
   "answer": "A"
  },
  {
   "id": "A13",
   "level": 2,
   "primary_unit": 2,
   "units": [
    2,
    3,
    4
   ],
   "kind": "規則",
   "stem_html": "<pre><code class=\"language-python\">&gt;&gt;&gt; names = ['Amy', 'Ben', 'Cathy']\n&gt;&gt;&gt; names[-1][1:3] + names[0][0] * 2\n</code></pre>\n<p>結果為何？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>'atA'</code>"
    },
    {
     "key": "B",
     "html": "<code>'athAA'</code>"
    },
    {
     "key": "C",
     "html": "<code>'atAA'</code>"
    },
    {
     "key": "D",
     "html": "<code>'atAmyAmy'</code>"
    }
   ],
   "answer": "C"
  },
  {
   "id": "A15",
   "level": 3,
   "primary_unit": 1,
   "units": [
    1
   ],
   "kind": "規則",
   "stem_html": "<p>商店週年慶的優惠是「先折 30 元，再打八折」。一件商品原價 <code>price = 200</code>，店員寫了 <code>price - 30 * 0.8</code>，結果得到 <code>176.0</code>，和預期的 136 不同。下列哪個說明與改法正確？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>0.8</code> 是浮點數，和整數一起計算時會出錯；應把 <code>0.8</code> 改成整數"
    },
    {
     "key": "B",
     "html": "應改寫成 <code>price * 0.8 - 30</code>"
    },
    {
     "key": "C",
     "html": "Python 由左到右計算，所以算出的是 <code>(200 - 30) * 0.8</code>；應改成 <code>price - (30 * 0.8)</code>"
    },
    {
     "key": "D",
     "html": "Python 先算乘法，算出的是「從 200 減掉打八折後的 30」；應加上括號，寫成 <code>(price - 30) * 0.8</code>"
    }
   ],
   "answer": "D"
  },
  {
   "id": "A16",
   "level": 3,
   "primary_unit": 3,
   "units": [
    2,
    3
   ],
   "kind": "規則",
   "stem_html": "<p>訂單編號的格式是 <code>'ORD-'</code> 加上一串數字，<strong>數字的位數不一定</strong>。系統要把編號遮蔽成只顯示最後 3 碼，例如 <code>'ORD-004512'</code> 要變成 <code>'ORD-***512'</code>。設 <code>s</code> 是訂單編號，下列哪個寫法對所有編號都正確？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>s[:4] + '***' + s[-3:]</code>"
    },
    {
     "key": "B",
     "html": "<code>s[:4] + '***' + s[7:]</code>"
    },
    {
     "key": "C",
     "html": "<code>s[:5] + '***' + s[-3:]</code>"
    },
    {
     "key": "D",
     "html": "<code>s[4:] + '***' + s[-3:]</code>"
    }
   ],
   "answer": "A"
  },
  {
   "id": "A17",
   "level": 3,
   "primary_unit": 4,
   "units": [
    4
   ],
   "kind": "追蹤",
   "stem_html": "<p>老師想保留原始成績，另外做一份第一位同學加 5 分的清單。他寫了下面的程式，結果兩份清單都被加分了：</p>\n<pre><code class=\"language-python\">scores = [60, 70]\ncurved = scores\ncurved[0] = curved[0] + 5\nprint(scores, curved)\n</code></pre>\n<p>（印出 <code>[65, 70] [65, 70]</code>）</p>\n<p>如果<strong>只能修改一行</strong>，下列哪個改法可以讓程式印出 <code>[60, 70] [65, 70]</code>？</p>",
   "options": [
    {
     "key": "A",
     "html": "把第 3 行改成 <code>curved[0] = scores[0] + 5</code>"
    },
    {
     "key": "B",
     "html": "把第 2 行改成 <code>curved = scores[:]</code>"
    },
    {
     "key": "C",
     "html": "把第 4 行改成 <code>print(scores[:], curved)</code>"
    },
    {
     "key": "D",
     "html": "把第 2 行改成 <code>curved = [scores]</code>"
    }
   ],
   "answer": "B"
  },
  {
   "id": "A18",
   "level": 3,
   "primary_unit": 1,
   "units": [
    1
   ],
   "kind": "追蹤",
   "stem_html": "<p>小美在互動模式中先算出一件商品的單價，再設定數量，想直接用 <code>_</code> 算出總價：</p>\n<pre><code class=\"language-python\">&gt;&gt;&gt; 10 * 3\n30\n&gt;&gt;&gt; qty = 4\n&gt;&gt;&gt; _ * qty\n</code></pre>\n<p>最後一行會顯示什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>16</code>"
    },
    {
     "key": "B",
     "html": "出現錯誤，因為 <code>_</code> 已經被清除"
    },
    {
     "key": "C",
     "html": "<code>120</code>"
    },
    {
     "key": "D",
     "html": "<code>12</code>"
    }
   ],
   "answer": "C"
  }
 ],
 "B": [
  {
   "id": "B1",
   "level": 1,
   "primary_unit": 1,
   "units": [
    1
   ],
   "kind": "規則",
   "stem_html": "<pre><code class=\"language-python\">x = 15\nif x &gt; 10:\n    print('big')\nelif x &gt; 5:\n    print('medium')\nif x % 2 == 1:\n    print('odd')\nelse:\n    print('even')\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>big</code>"
    },
    {
     "key": "B",
     "html": "<code>big</code>、<code>medium</code>、<code>odd</code>"
    },
    {
     "key": "C",
     "html": "<code>big</code>、<code>odd</code>"
    },
    {
     "key": "D",
     "html": "<code>medium</code>、<code>odd</code>"
    }
   ],
   "answer": "C"
  },
  {
   "id": "B3",
   "level": 1,
   "primary_unit": 2,
   "units": [
    2
   ],
   "kind": "規則",
   "stem_html": "<p>下列三個運算式的結果，哪一組正確？</p>\n<pre><code class=\"language-python\">list(range(2, 11, 3))\nlist(range(5, 0, -2))\nlist(range(3, 3))\n</code></pre>",
   "options": [
    {
     "key": "A",
     "html": "<code>[2, 5, 8, 11]</code>、<code>[5, 3, 1]</code>、<code>[3]</code>"
    },
    {
     "key": "B",
     "html": "<code>[2, 5, 8]</code>、<code>[5, 3, 1, -1]</code>、<code>[]</code>"
    },
    {
     "key": "C",
     "html": "<code>[2, 5, 8, 11]</code>、<code>[5, 3, 1, 0]</code>、<code>[]</code>"
    },
    {
     "key": "D",
     "html": "<code>[2, 5, 8]</code>、<code>[5, 3, 1]</code>、<code>[]</code>"
    }
   ],
   "answer": "D"
  },
  {
   "id": "B5",
   "level": 1,
   "primary_unit": 3,
   "units": [
    3
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">for i in range(1, 4):\n    for j in range(1, 4):\n        if i * j &gt;= 4:\n            break\n        print(i, j)\n</code></pre>\n<p>總共會印出幾行？最後一行是什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "3 行，最後是 <code>1 3</code>"
    },
    {
     "key": "B",
     "html": "5 行，最後是 <code>3 1</code>"
    },
    {
     "key": "C",
     "html": "9 行，最後是 <code>3 3</code>"
    },
    {
     "key": "D",
     "html": "4 行，最後是 <code>2 1</code>"
    }
   ],
   "answer": "B"
  },
  {
   "id": "B7",
   "level": 1,
   "primary_unit": 4,
   "units": [
    4
   ],
   "kind": "規則",
   "stem_html": "<p>下列哪一段程式，執行後<strong>剛好印出一次</strong> <code>done</code>？</p>",
   "options": [
    {
     "key": "A",
     "html": "<pre><code class=\"language-python\">for i in range(3):\n    if i == 1:\n        break\nelse:\n    print('done')\n</code></pre>"
    },
    {
     "key": "B",
     "html": "<pre><code class=\"language-python\">for i in range(0):\n    pass\nelse:\n    print('done')\n</code></pre>"
    },
    {
     "key": "C",
     "html": "<pre><code class=\"language-python\">for i in range(3):\n    if i == 5:\n        break\n    else:\n        print('done')\n</code></pre>"
    },
    {
     "key": "D",
     "html": "<pre><code class=\"language-python\">while True:\n    break\nelse:\n    print('done')\n</code></pre>"
    }
   ],
   "answer": "B"
  },
  {
   "id": "B10",
   "level": 2,
   "primary_unit": 1,
   "units": [
    1,
    2,
    4
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">for n in range(1, 6):\n    match n % 3:\n        case 0:\n            print(n)\n        case 1:\n            pass\n        case _:\n            print(-n)\n</code></pre>\n<p>會依序印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>3</code>"
    },
    {
     "key": "B",
     "html": "<code>-1</code>、<code>-2</code>、<code>3</code>、<code>-4</code>、<code>-5</code>"
    },
    {
     "key": "C",
     "html": "<code>3</code>、<code>-5</code>"
    },
    {
     "key": "D",
     "html": "<code>-2</code>、<code>3</code>、<code>-5</code>"
    }
   ],
   "answer": "D"
  },
  {
   "id": "B12",
   "level": 2,
   "primary_unit": 2,
   "units": [
    2,
    4
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">a = [3, 8, 2, 9]\nfor i in range(len(a)):\n    if a[i] &gt; 8:\n        print(i)\n        break\nelse:\n    print('none')\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>9</code>"
    },
    {
     "key": "B",
     "html": "<code>3</code>"
    },
    {
     "key": "C",
     "html": "<code>none</code>"
    },
    {
     "key": "D",
     "html": "<code>1</code>"
    }
   ],
   "answer": "B"
  },
  {
   "id": "B13",
   "level": 2,
   "primary_unit": 3,
   "units": [
    1,
    3
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">nums = [1, 2, 3, 4, 5, 6]\nkept = []\nfor n in nums:\n    if n % 2 == 0:\n        continue\n    if n &gt; 4:\n        break\n    kept.append(n)\nprint(kept)\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>[1, 3]</code>"
    },
    {
     "key": "B",
     "html": "<code>[1, 3, 5]</code>"
    },
    {
     "key": "C",
     "html": "<code>[1]</code>"
    },
    {
     "key": "D",
     "html": "<code>[2, 4]</code>"
    }
   ],
   "answer": "A"
  },
  {
   "id": "B14",
   "level": 2,
   "primary_unit": 4,
   "units": [
    3,
    4
   ],
   "kind": "追蹤",
   "stem_html": "<pre><code class=\"language-python\">n = 0\nwhile n &lt; 5:\n    n = n + 1\n    if n == 3:\n        continue\n    if n == 7:\n        break\nelse:\n    print('finish', n)\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "什麼都不印"
    },
    {
     "key": "B",
     "html": "<code>finish 3</code>"
    },
    {
     "key": "C",
     "html": "<code>finish 5</code>"
    },
    {
     "key": "D",
     "html": "<code>finish 7</code>"
    }
   ],
   "answer": "C"
  },
  {
   "id": "B16",
   "level": 3,
   "primary_unit": 2,
   "units": [
    2
   ],
   "kind": "規則",
   "stem_html": "<p>小傑要列出 2000 年到 2024 年之間的每一屆夏季奧運年份（每 4 年一次），<strong>從 2024 年開始往回列，而且要包含 2000 年</strong>。下列哪個寫法正確？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>range(2024, 2000, -4)</code>"
    },
    {
     "key": "B",
     "html": "<code>range(2000, 2024, 4)</code>"
    },
    {
     "key": "C",
     "html": "<code>range(2024, 1999, -4)</code>"
    },
    {
     "key": "D",
     "html": "<code>range(2024, 2000, 4)</code>"
    }
   ],
   "answer": "C"
  },
  {
   "id": "B17",
   "level": 3,
   "primary_unit": 3,
   "units": [
    3
   ],
   "kind": "規則",
   "stem_html": "<p>下面的程式會找出「乘以 3 之後仍小於 100」的最大的 3 的次方數，結果印出 <code>81</code>：</p>\n<pre><code class=\"language-python\">n = 1\nwhile n * 3 &lt; 100:\n    n = n * 3\nprint(n)\n</code></pre>\n<p>小華想改用 <code>while True</code> 寫出同樣的功能：</p>\n<pre><code class=\"language-python\">n = 1\nwhile True:\n    if ________:\n        break\n    n = n * 3\nprint(n)\n</code></pre>\n<p>空格中應該填入什麼，才會同樣印出 <code>81</code>？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>n * 3 &gt;= 100</code>"
    },
    {
     "key": "B",
     "html": "<code>n * 3 &lt; 100</code>"
    },
    {
     "key": "C",
     "html": "<code>n &gt;= 100</code>"
    },
    {
     "key": "D",
     "html": "<code>n &lt; 100</code>"
    }
   ],
   "answer": "A"
  },
  {
   "id": "B18",
   "level": 3,
   "primary_unit": 4,
   "units": [
    4
   ],
   "kind": "規則",
   "stem_html": "<p>小美在寫處理訂單的程式，退貨的部分還沒想好怎麼寫，先寫了一行註解，結果程式一執行就出錯：</p>\n<pre><code class=\"language-python\">for item in orders:\n    if item == 'return':\n        # 之後再寫退貨的處理\n    else:\n        print(item)\n</code></pre>\n<p>下列哪個做法，可以讓程式先正常執行？</p>",
   "options": [
    {
     "key": "A",
     "html": "在註解那一行的位置（同樣的縮排）加上 <code>pass</code>"
    },
    {
     "key": "B",
     "html": "把註解那一行刪掉"
    },
    {
     "key": "C",
     "html": "把 <code>if</code> 改成 <code>while</code>"
    },
    {
     "key": "D",
     "html": "在 <code>else</code> 底下多加一行 <code>pass</code>"
    }
   ],
   "answer": "A"
  },
  {
   "id": "B20",
   "level": 3,
   "primary_unit": 1,
   "units": [
    1
   ],
   "kind": "追蹤",
   "stem_html": "<p>老師要刪除成績 list 中所有不及格（低於 60）的分數，寫了下面的程式：</p>\n<pre><code class=\"language-python\">scores = [55, 40, 70, 30, 80]\nfor s in scores:\n    if s &lt; 60:\n        scores.remove(s)\nprint(scores)\n</code></pre>\n<p>會印出什麼？</p>",
   "options": [
    {
     "key": "A",
     "html": "<code>[70, 80]</code>"
    },
    {
     "key": "B",
     "html": "<code>[55, 70, 80]</code>"
    },
    {
     "key": "C",
     "html": "<code>[40, 30, 70, 80]</code>"
    },
    {
     "key": "D",
     "html": "<code>[40, 70, 80]</code>"
    }
   ],
   "answer": "D"
  }
 ]
};
