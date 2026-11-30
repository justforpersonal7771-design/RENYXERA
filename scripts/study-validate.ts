// Blueprint check: every topic must meet the minimums in docs/study-materials/BLUEPRINT-FINAL.md. Run: npx tsx scripts/study-validate.ts
import { validateTopic } from "../lib/study/schema";
import { TOC_REGULAR } from "../content/study/CS/toc-a";
import { TOC_REG_PROPS } from "../content/study/CS/toc-b";
import { TOC_CFL } from "../content/study/CS/toc-c";
import { TOC_CFL_PROPS } from "../content/study/CS/toc-d";
import { TOC_TM } from "../content/study/CS/toc-e";
import { TOC_DECIDE } from "../content/study/CS/toc-f";
import { V2_DB_ER as DB_ER, V2_DB_REL as DB_REL, V2_DB_RA as DB_RA, V2_DB_SQL as DB_SQL, V2_DB_NORM as DB_NORM, V2_DB_INDEX as DB_INDEX, V2_DB_TXN as DB_TXN, V2_DB_CC as DB_CC } from "../content/study/CS/db-v2";
import { V2_OS_PROC as OS_PROCESSES, V2_OS_SYNC as OS_SYNC, V2_OS_DEADLOCK as OS_DEADLOCK, V2_OS_SCHED as OS_SCHEDULING, V2_OS_MEMORY as OS_MEMORY, V2_OS_VM as OS_VM, V2_OS_FS as OS_FS } from "../content/study/CS/os-v2";
import { V2_COA_CACHE as COA_CACHE, V2_COA_ISA as COA_ISA, V2_COA_DP as COA_DATAPATH, V2_COA_PIPE as COA_PIPE, V2_COA_MEM as COA_MEM, V2_COA_IO as COA_IO } from "../content/study/CS/coa-v2";
import { PDS_C } from "../content/study/CS/pds-a";
import { PDS_REC, PDS_ARR } from "../content/study/CS/pds-b";
import { PDS_SQ, PDS_LL } from "../content/study/CS/pds-c";
import { PDS_TREE, PDS_HEAP } from "../content/study/CS/pds-d";
import { PDS_GRAPH } from "../content/study/CS/pds-e";
import { V2_ASYM as ALGO_ASYM, V2_SORT as ALGO_SORT, V2_HASH as ALGO_HASH, V2_DC as ALGO_DC, V2_GREEDY as ALGO_GREEDY, V2_DP as ALGO_DP, V2_GRAPH as ALGO_GRAPH, V2_MST as ALGO_MST, V2_SP as ALGO_SP } from "../content/study/CS/algo-v2";
import { DM_LOGIC, DM_FOL } from "../content/study/CS/dm-logic";
import { DM_SETS, DM_POSET, DM_GROUPS } from "../content/study/CS/dm-sets";
import { DM_GRAPH } from "../content/study/CS/dm-graph";
import { DM_COUNT, DM_RECUR } from "../content/study/CS/dm-count";
import { CN_LAYERS } from "../content/study/CS/cn-layers";
import { CN_DLL } from "../content/study/CS/cn-dll";
import { CN_IP } from "../content/study/CS/cn-ip";
import { CN_TCP } from "../content/study/CS/cn-tcp";
import { CN_APP } from "../content/study/CS/cn-app";
let bad = 0;
for (const t of [...TOC_REGULAR.topics, ...TOC_REG_PROPS.topics, ...TOC_CFL.topics, ...TOC_CFL_PROPS.topics, ...TOC_TM.topics, ...TOC_DECIDE.topics, ...COA_CACHE.topics, ...COA_ISA.topics, ...COA_DATAPATH.topics, ...COA_PIPE.topics, ...COA_MEM.topics, ...COA_IO.topics, ...OS_DEADLOCK.topics, ...OS_PROCESSES.topics, ...OS_SCHEDULING.topics, ...OS_SYNC.topics, ...OS_MEMORY.topics, ...OS_VM.topics, ...OS_FS.topics, ...CN_LAYERS.topics, ...CN_DLL.topics, ...CN_IP.topics, ...CN_TCP.topics, ...CN_APP.topics, ...DM_LOGIC.topics, ...DM_FOL.topics, ...DM_SETS.topics, ...DM_POSET.topics, ...DM_GROUPS.topics, ...DM_GRAPH.topics, ...DM_COUNT.topics, ...DM_RECUR.topics, ...ALGO_GREEDY.topics, ...ALGO_DP.topics, ...ALGO_GRAPH.topics, ...ALGO_MST.topics, ...ALGO_SP.topics, ...ALGO_ASYM.topics, ...ALGO_SORT.topics, ...ALGO_HASH.topics, ...ALGO_DC.topics, ...PDS_C.topics, ...PDS_REC.topics, ...PDS_ARR.topics, ...PDS_SQ.topics, ...PDS_LL.topics, ...PDS_TREE.topics, ...PDS_HEAP.topics, ...PDS_GRAPH.topics, ...DB_ER.topics, ...DB_REL.topics, ...DB_RA.topics, ...DB_SQL.topics, ...DB_NORM.topics, ...DB_INDEX.topics, ...DB_TXN.topics, ...DB_CC.topics]) { const p = validateTopic(t); bad += p.length; console.log(p.length ? p.join("\n") : `ok  ${t.id}`); }
process.exit(bad ? 1 : 0);
