const { useState, useEffect, useMemo, useCallback } = React;
const { Check, ChevronDown, ChevronRight, ExternalLink, Search, RotateCcw } = LucideReact;

const API_BASE_URL = 'https://backend-master-dsa-sheet.onrender.com';

// ---------------------------------------------------------------------------
// Data: 210 problems common to NeetCode 250 and Striver's A2Z Sheet (474)
// ---------------------------------------------------------------------------
const TOPICS = [
  { name: "Arrays & Hashing", problems: [
    [217,"Contains Duplicate","Easy"],[242,"Valid Anagram","Easy"],[1,"Two Sum","Easy"],
    [49,"Group Anagrams","Medium"],[347,"Top K Frequent Elements","Medium"],
    [238,"Product of Array Except Self","Medium"],[128,"Longest Consecutive Sequence","Medium"],
    [73,"Set Matrix Zeroes","Medium"],[118,"Pascal's Triangle","Easy"],
    [53,"Maximum Subarray","Medium"],[31,"Next Permutation","Medium"],[75,"Sort Colors","Medium"],
    [48,"Rotate Image","Medium"],[54,"Spiral Matrix","Medium"],[169,"Majority Element","Easy"],
    [229,"Majority Element II","Medium"],[56,"Merge Intervals","Medium"],[189,"Rotate Array","Medium"],
    [485,"Max Consecutive Ones","Easy"],[27,"Remove Element","Easy"],
    [1929,"Concatenation of Array","Easy"],[1299,"Replace Elements with Greatest Element on Right Side","Easy"],
    [392,"Is Subsequence","Easy"],[58,"Length of Last Word","Easy"],[14,"Longest Common Prefix","Easy"],
  ]},
  { name: "Two Pointers", problems: [
    [125,"Valid Palindrome","Easy"],[167,"Two Sum II - Input Array Is Sorted","Medium"],
    [15,"3Sum","Medium"],[18,"4Sum","Medium"],[11,"Container With Most Water","Medium"],
    [42,"Trapping Rain Water","Hard"],[26,"Remove Duplicates from Sorted Array","Easy"],
    [80,"Remove Duplicates from Sorted Array II","Medium"],[283,"Move Zeroes","Easy"],
    [977,"Squares of a Sorted Array","Easy"],[344,"Reverse String","Easy"],
    [88,"Merge Sorted Array","Easy"],[680,"Valid Palindrome II","Easy"],
    [1768,"Merge Strings Alternately","Easy"],[941,"Valid Mountain Array","Easy"],
  ]},
  { name: "Sliding Window", problems: [
    [121,"Best Time to Buy and Sell Stock","Easy"],
    [3,"Longest Substring Without Repeating Characters","Medium"],
    [424,"Longest Repeating Character Replacement","Medium"],[567,"Permutation in String","Medium"],
    [76,"Minimum Window Substring","Hard"],[239,"Sliding Window Maximum","Hard"],
    [1004,"Max Consecutive Ones III","Medium"],
    [1358,"Number of Substrings Containing All Three Characters","Medium"],
    [930,"Binary Subarrays With Sum","Medium"],[1248,"Count Number of Nice Subarrays","Medium"],
    [992,"Subarrays with K Different Integers","Hard"],
    [1423,"Maximum Points You Can Obtain from Cards","Medium"],
  ]},
  { name: "Binary Search", problems: [
    [704,"Binary Search","Easy"],[74,"Search a 2D Matrix","Medium"],[240,"Search a 2D Matrix II","Medium"],
    [33,"Search in Rotated Sorted Array","Medium"],[81,"Search in Rotated Sorted Array II","Medium"],
    [153,"Find Minimum in Rotated Sorted Array","Medium"],
    [34,"Find First and Last Position of Element in Sorted Array","Medium"],
    [540,"Single Element in a Sorted Array","Medium"],[875,"Koko Eating Bananas","Medium"],
    [1011,"Capacity To Ship Packages Within D Days","Medium"],[4,"Median of Two Sorted Arrays","Hard"],
    [410,"Split Array Largest Sum","Hard"],[1539,"Kth Missing Positive Number","Easy"],
    [162,"Find Peak Element","Medium"],[35,"Search Insert Position","Easy"],
  ]},
  { name: "Linked List", problems: [
    [206,"Reverse Linked List","Easy"],[876,"Middle of the Linked List","Easy"],
    [21,"Merge Two Sorted Lists","Easy"],[141,"Linked List Cycle","Easy"],
    [142,"Linked List Cycle II","Medium"],[160,"Intersection of Two Linked Lists","Easy"],
    [19,"Remove Nth Node From End of List","Medium"],[234,"Palindrome Linked List","Easy"],
    [138,"Copy List with Random Pointer","Medium"],[2,"Add Two Numbers","Medium"],
    [25,"Reverse Nodes in k-Group","Hard"],[23,"Merge k Sorted Lists","Hard"],
    [146,"LRU Cache","Medium"],[61,"Rotate List","Medium"],
    [83,"Remove Duplicates from Sorted List","Easy"],[82,"Remove Duplicates from Sorted List II","Medium"],
    [203,"Remove Linked List Elements","Easy"],[328,"Odd Even Linked List","Medium"],
  ]},
  { name: "Trees & BST", problems: [
    [226,"Invert Binary Tree","Easy"],[104,"Maximum Depth of Binary Tree","Easy"],
    [543,"Diameter of Binary Tree","Easy"],[110,"Balanced Binary Tree","Easy"],[100,"Same Tree","Easy"],
    [572,"Subtree of Another Tree","Easy"],[235,"Lowest Common Ancestor of a BST","Medium"],
    [236,"Lowest Common Ancestor of a Binary Tree","Medium"],
    [102,"Binary Tree Level Order Traversal","Medium"],[199,"Binary Tree Right Side View","Medium"],
    [103,"Binary Tree Zigzag Level Order Traversal","Medium"],
    [105,"Construct Binary Tree from Preorder and Inorder Traversal","Medium"],
    [98,"Validate Binary Search Tree","Medium"],[230,"Kth Smallest Element in a BST","Medium"],
    [124,"Binary Tree Maximum Path Sum","Hard"],[297,"Serialize and Deserialize Binary Tree","Hard"],
    [114,"Flatten Binary Tree to Linked List","Medium"],[101,"Symmetric Tree","Easy"],
    [111,"Minimum Depth of Binary Tree","Easy"],[112,"Path Sum","Easy"],
    [222,"Count Complete Tree Nodes","Easy"],[662,"Maximum Width of Binary Tree","Medium"],
    [863,"All Nodes Distance K in Binary Tree","Medium"],[94,"Binary Tree Inorder Traversal","Easy"],
    [144,"Binary Tree Preorder Traversal","Easy"],
  ]},
  { name: "Stack & Queue", problems: [
    [20,"Valid Parentheses","Easy"],[155,"Min Stack","Medium"],[150,"Evaluate Reverse Polish Notation","Medium"],
    [22,"Generate Parentheses","Medium"],[739,"Daily Temperatures","Medium"],
    [84,"Largest Rectangle in Histogram","Hard"],[85,"Maximal Rectangle","Hard"],
    [402,"Remove K Digits","Medium"],[496,"Next Greater Element I","Easy"],
    [503,"Next Greater Element II","Medium"],[232,"Implement Queue using Stacks","Easy"],
    [225,"Implement Stack using Queues","Easy"],
  ]},
  { name: "Backtracking", problems: [
    [78,"Subsets","Medium"],[90,"Subsets II","Medium"],[39,"Combination Sum","Medium"],
    [40,"Combination Sum II","Medium"],[46,"Permutations","Medium"],[47,"Permutations II","Medium"],
    [17,"Letter Combinations of a Phone Number","Medium"],[79,"Word Search","Medium"],
    [131,"Palindrome Partitioning","Medium"],[51,"N-Queens","Hard"],[37,"Sudoku Solver","Hard"],
    [52,"N-Queens II","Hard"],
  ]},
  { name: "Graphs", problems: [
    [200,"Number of Islands","Medium"],[695,"Max Area of Island","Medium"],[133,"Clone Graph","Medium"],
    [994,"Rotting Oranges","Medium"],[417,"Pacific Atlantic Water Flow","Medium"],
    [207,"Course Schedule","Medium"],[210,"Course Schedule II","Medium"],
    [785,"Is Graph Bipartite?","Medium"],[802,"Find Eventual Safe States","Medium"],
    [127,"Word Ladder","Hard"],[743,"Network Delay Time","Medium"],
    [1584,"Min Cost to Connect All Points","Medium"],[684,"Redundant Connection","Medium"],
    [542,"01 Matrix","Medium"],[130,"Surrounded Regions","Medium"],[733,"Flood Fill","Easy"],
    [1091,"Shortest Path in Binary Matrix","Medium"],[721,"Accounts Merge","Medium"],
    [323,"Number of Connected Components in an Undirected Graph","Medium"],
    [1971,"Find if Path Exists in Graph","Easy"],
  ]},
  { name: "Dynamic Programming", problems: [
    [70,"Climbing Stairs","Easy"],[198,"House Robber","Medium"],[213,"House Robber II","Medium"],
    [322,"Coin Change","Medium"],[518,"Coin Change II","Medium"],
    [300,"Longest Increasing Subsequence","Medium"],[1143,"Longest Common Subsequence","Medium"],
    [72,"Edit Distance","Medium"],[416,"Partition Equal Subset Sum","Medium"],
    [62,"Unique Paths","Medium"],[63,"Unique Paths II","Medium"],[64,"Minimum Path Sum","Medium"],
    [122,"Best Time to Buy and Sell Stock II","Medium"],[123,"Best Time to Buy and Sell Stock III","Hard"],
    [188,"Best Time to Buy and Sell Stock IV","Hard"],[309,"Best Time to Buy and Sell Stock with Cooldown","Medium"],
    [714,"Best Time to Buy and Sell Stock with Transaction Fee","Medium"],[312,"Burst Balloons","Hard"],
    [115,"Distinct Subsequences","Hard"],[1092,"Shortest Common Supersequence","Hard"],
    [583,"Delete Operation for Two Strings","Medium"],[44,"Wildcard Matching","Hard"],
    [10,"Regular Expression Matching","Hard"],[139,"Word Break","Medium"],[494,"Target Sum","Medium"],
  ]},
  { name: "Greedy & Bit Manipulation", problems: [
    [55,"Jump Game","Medium"],[45,"Jump Game II","Medium"],[134,"Gas Station","Medium"],
    [846,"Hand of Straights","Medium"],[678,"Valid Parenthesis String","Medium"],
    [136,"Single Number","Easy"],[191,"Number of 1 Bits","Easy"],[338,"Counting Bits","Easy"],
    [190,"Reverse Bits","Easy"],[7,"Reverse Integer","Medium"],[435,"Non-overlapping Intervals","Medium"],
    [763,"Partition Labels","Medium"],[455,"Assign Cookies","Easy"],[268,"Missing Number","Easy"],
    [57,"Insert Interval","Medium"],[621,"Task Scheduler","Medium"],[1046,"Last Stone Weight","Easy"],
    [406,"Queue Reconstruction by Height","Medium"],[135,"Candy","Hard"],[330,"Patching Array","Hard"],
    [231,"Power of Two","Easy"],
  ]},
  { name: "Heaps & Tries", problems: [
    [703,"Kth Largest Element in a Stream","Easy"],[215,"Kth Largest Element in an Array","Medium"],
    [973,"K Closest Points to Origin","Medium"],[295,"Find Median from Data Stream","Hard"],
    [208,"Implement Trie (Prefix Tree)","Medium"],[211,"Design Add and Search Words Data Structure","Medium"],
    [212,"Word Search II","Hard"],[218,"The Skyline Problem","Hard"],[299,"Bulls and Cows","Medium"],
  ]},
];

const TOTAL = TOPICS.reduce((s, t) => s + t.problems.length, 0);

const DIFF_STYLE = {
  Easy:   { color: "#3ecf8e", bg: "rgba(62,207,142,0.12)" },
  Medium: { color: "#e3b341", bg: "rgba(227,179,65,0.12)" },
  Hard:   { color: "#f0616d", bg: "rgba(240,97,109,0.12)" },
};

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/\s*-\s*/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function App() {
  const [solved, setSolved] = useState(new Set());
  const [loaded, setLoaded] = useState(false);
  const [dbOk, setDbOk] = useState(true);
  const [query, setQuery] = useState("");
  const [openTopics, setOpenTopics] = useState(new Set([TOPICS[0].name]));
  const [diffFilter, setDiffFilter] = useState("All");

  // Load progress from backend SQLite DB on startup
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/solved`);
        if (!res.ok) throw new Error('DB fetch error');
        const idsArray = await res.json();
        if (!cancelled) {
          setSolved(new Set(idsArray));
          setDbOk(true);
        }
      } catch (e) {
        console.error('Error fetching progress from SQLite:', e);
        if (!cancelled) setDbOk(false);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Sync check/uncheck status to database
  const toggle = useCallback(async (id) => {
    const isCurrentlySolved = solved.has(id);
    
    // Snappy optimistic UI state update
    setSolved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

    try {
      if (isCurrentlySolved) {
        const res = await fetch(`${API_BASE_URL}/api/solved/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete solved problem');
      } else {
        const res = await fetch(`${API_BASE_URL}/api/solved`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id })
        });
        if (!res.ok) throw new Error('Failed to save solved problem');
      }
      setDbOk(true);
    } catch (e) {
      console.error('Error syncing problem progress with server:', e);
      setDbOk(false);
      
      // Rollback on fail
      setSolved((prev) => {
        const next = new Set(prev);
        if (isCurrentlySolved) next.add(id); else next.delete(id);
        return next;
      });
    }
  }, [solved]);

  // Sync reset progress to database
  const resetAll = useCallback(async () => {
    if (!confirm('Are you sure you want to reset all progress?')) return;
    
    const previousSolved = new Set(solved);
    setSolved(new Set());

    try {
      const res = await fetch(`${API_BASE_URL}/api/solved/reset`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to reset problems');
      setDbOk(true);
    } catch (e) {
      console.error('Error resetting database progress:', e);
      setDbOk(false);
      setSolved(previousSolved); // Rollback
    }
  }, [solved]);

  const toggleTopic = (name) => {
    setOpenTopics((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name); else next.add(name);
      return next;
    });
  };

  const q = query.trim().toLowerCase();

  const filteredTopics = useMemo(() => {
    return TOPICS.map((t) => {
      const problems = t.problems.filter(([id, title, diff]) => {
        const matchesQ = !q || title.toLowerCase().includes(q) || String(id).includes(q);
        const matchesD = diffFilter === "All" || diff === diffFilter;
        return matchesQ && matchesD;
      });
      return { ...t, problems };
    }).filter((t) => t.problems.length > 0);
  }, [q, diffFilter]);

  const solvedCount = solved.size;
  const pct = TOTAL ? Math.round((solvedCount / TOTAL) * 100) : 0;

  const diffCounts = useMemo(() => {
    const c = { Easy: 0, Medium: 0, Hard: 0 };
    TOPICS.forEach((t) => t.problems.forEach(([, , d]) => { c[d]++; }));
    return c;
  }, []);

  const diffSolved = useMemo(() => {
    const c = { Easy: 0, Medium: 0, Hard: 0 };
    TOPICS.forEach((t) => t.problems.forEach(([id, , d]) => { if (solved.has(id)) c[d]++; }));
    return c;
  }, [solved]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0b0d10",
      color: "#e6e8eb",
      fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
      padding: "0",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        ::selection { background: #2dd4bf44; }
        .mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }
        .row:hover { background: #14181d !important; }
        .chk:hover { border-color: #2dd4bf !important; }
        input[type="text"]::placeholder { color: #5b6470; }
        .topic-head:hover { background: #14181d; }
        .scroll::-webkit-scrollbar { width: 8px; height: 8px; }
        .scroll::-webkit-scrollbar-thumb { background: #262b31; border-radius: 8px; }
      `}</style>

      {/* Top bar */}
      <div style={{
        borderBottom: "1px solid #1c2127",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 16,
        position: "sticky",
        top: 0,
        background: "#0b0d10ee",
        backdropFilter: "blur(8px)",
        zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "linear-gradient(135deg,#2dd4bf,#0ea5a0)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 800, color: "#04201c", fontSize: 15,
          }}>∩</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: -0.2 }}>
              Common DSA Sheet Tracker
            </div>
            <div style={{ fontSize: 12, color: "#6b7480" }}>
              NeetCode 250 ∩ Striver A2Z — {TOTAL} shared problems
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5 }}>
            {["Easy", "Medium", "Hard"].map((d) => (
              <span key={d} style={{ color: DIFF_STYLE[d].color }}>
                {diffSolved[d]}<span className="mono" style={{ color: "#4d5560" }}>/{diffCounts[d]}</span> {d}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 200 }}>
            <div className="mono" style={{ fontSize: 13, color: "#9aa3ad", whiteSpace: "nowrap" }}>
              {solvedCount}/{TOTAL}
            </div>
            <div style={{ width: 130, height: 7, borderRadius: 99, background: "#1c2127", overflow: "hidden" }}>
              <div style={{
                width: `${pct}%`, height: "100%",
                background: "linear-gradient(90deg,#2dd4bf,#22c55e)",
                transition: "width .3s ease",
              }} />
            </div>
            <div className="mono" style={{ fontSize: 13, color: "#2dd4bf", width: 34 }}>{pct}%</div>
          </div>

          <button
            onClick={resetAll}
            title="Reset all progress"
            style={{
              display: "flex", alignItems: "center", gap: 6,
              background: "transparent", border: "1px solid #262b31", color: "#8b94a0",
              borderRadius: 7, padding: "7px 10px", fontSize: 12.5, cursor: "pointer",
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      {!dbOk && loaded && (
        <div style={{
          margin: "14px 28px 0", padding: "10px 14px", borderRadius: 8,
          background: "#3a1f1fcc", border: "1px solid #5a2c2c", color: "#f0a7a7", fontSize: 12.5,
        }}>
          Connection issue with SQLite database - updates might not persist.
        </div>
      )}

      {/* Controls */}
      <div style={{
        padding: "18px 28px 4px", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#12151a", border: "1px solid #1c2127", borderRadius: 8,
          padding: "8px 12px", flex: "1 1 260px", maxWidth: 380,
        }}>
          <Search size={15} color="#5b6470" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or LC number..."
            style={{
              background: "transparent", border: "none", outline: "none",
              color: "#e6e8eb", fontSize: 13.5, width: "100%",
            }}
          />
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {["All", "Easy", "Medium", "Hard"].map((d) => (
            <button
              key={d}
              onClick={() => setDiffFilter(d)}
              style={{
                fontSize: 12.5, padding: "7px 12px", borderRadius: 7, cursor: "pointer",
                border: `1px solid ${diffFilter === d ? (DIFF_STYLE[d]?.color || "#2dd4bf") : "#1c2127"}`,
                background: diffFilter === d ? (DIFF_STYLE[d]?.bg || "#2dd4bf22") : "transparent",
                color: diffFilter === d ? (DIFF_STYLE[d]?.color || "#2dd4bf") : "#8b94a0",
              }}
            >
              {d}
            </button>
          ))}
        </div>

        <button
          onClick={() => setOpenTopics(new Set(TOPICS.map((t) => t.name)))}
          style={{ fontSize: 12.5, padding: "7px 12px", borderRadius: 7, cursor: "pointer",
            border: "1px solid #1c2127", background: "transparent", color: "#8b94a0" }}
        >
          Expand all
        </button>
        <button
          onClick={() => setOpenTopics(new Set())}
          style={{ fontSize: 12.5, padding: "7px 12px", borderRadius: 7, cursor: "pointer",
            border: "1px solid #1c2127", background: "transparent", color: "#8b94a0" }}
        >
          Collapse all
        </button>
      </div>

      {/* Topic list */}
      <div style={{ padding: "14px 28px 60px", maxWidth: 900 }}>
        {!loaded ? (
          <div style={{ color: "#5b6470", fontSize: 13.5, padding: "40px 0" }}>
            Loading database progress...
          </div>
        ) : filteredTopics.length === 0 ? (
          <div style={{ color: "#5b6470", fontSize: 13.5, padding: "40px 0" }}>
            No problems match your query.
          </div>
        ) : (
          filteredTopics.map((t) => {
            const topicSolved = t.problems.filter(([id]) => solved.has(id)).length;
            const isOpen = openTopics.has(t.name);
            return (
              <div key={t.name} style={{
                border: "1px solid #1c2127", borderRadius: 10, marginBottom: 10, overflow: "hidden",
                background: "#0e1114",
              }}>
                <div
                  className="topic-head"
                  onClick={() => toggleTopic(t.name)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "13px 16px", cursor: "pointer", userSelect: "none",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {isOpen ? <ChevronDown size={16} color="#5b6470" /> : <ChevronRight size={16} color="#5b6470" />}
                    <span style={{ fontWeight: 600, fontSize: 14.5 }}>{t.name}</span>
                    <span className="mono" style={{ fontSize: 12, color: "#5b6470" }}>
                      {topicSolved}/{t.problems.length}
                    </span>
                  </div>
                  <div style={{ width: 110, height: 6, borderRadius: 99, background: "#1c2127", overflow: "hidden" }}>
                    <div style={{
                      width: `${t.problems.length ? (topicSolved / t.problems.length) * 100 : 0}%`,
                      height: "100%", background: "#2dd4bf",
                    }} />
                  </div>
                </div>

                {isOpen && (
                  <div>
                    {t.problems.map(([id, title, diff]) => {
                      const isSolved = solved.has(id);
                      const url = `https://leetcode.com/problems/${slugify(title)}/`;
                      return (
                        <div
                          key={id}
                          className="row"
                          style={{
                            display: "flex", alignItems: "center", gap: 12,
                            padding: "10px 16px", borderTop: "1px solid #14181d",
                          }}
                        >
                          <button
                            className="chk"
                            onClick={() => toggle(id)}
                            aria-label={isSolved ? "Mark as not solved" : "Mark as solved"}
                            style={{
                              width: 20, height: 20, borderRadius: 5, flexShrink: 0,
                              border: `1.5px solid ${isSolved ? "#2dd4bf" : "#2b313a"}`,
                              background: isSolved ? "#2dd4bf" : "transparent",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              cursor: "pointer",
                            }}
                          >
                            {isSolved && <Check size={13} color="#04201c" strokeWidth={3} />}
                          </button>

                          <span className="mono" style={{ fontSize: 12, color: "#4d5560", width: 46, flexShrink: 0 }}>
                            {id}
                          </span>

                          <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              fontSize: 13.5, flex: 1,
                              color: isSolved ? "#6b7480" : "#dfe3e8",
                              textDecoration: isSolved ? "line-through" : "none",
                            }}
                          >
                            {title}
                          </a>

                          <span style={{
                            fontSize: 11, padding: "3px 8px", borderRadius: 5, flexShrink: 0,
                            color: DIFF_STYLE[diff].color, background: DIFF_STYLE[diff].bg,
                            fontWeight: 600,
                          }}>
                            {diff}
                          </span>

                          <a href={url} target="_blank" rel="noreferrer" style={{ color: "#4d5560", flexShrink: 0 }}>
                            <ExternalLink size={13} />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}

        <div style={{ marginTop: 30, fontSize: 12, color: "#4d5560", lineHeight: 1.6 }}>
          Problems appearing on both NeetCode 250 and Striver's A2Z Sheet, grouped by NeetCode's topic
          taxonomy. LeetCode links are generated from problem titles — if one doesn't resolve, search the
          title directly on LeetCode.
        </div>
      </div>
    </div>
  );
}

// Render component into root element
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
