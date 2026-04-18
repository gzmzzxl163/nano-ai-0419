// 儿童识字小报词汇库
// 每个场景包含三类词汇：core(核心), items(物品), env(环境)

const VOCABULARY = {
  "超市": {
    core: [
      { hanzi: "收银员", pinyin: "shōu yīn yuán" },
      { hanzi: "货架", pinyin: "huò jià" },
      { hanzi: "购物车", pinyin: "gòu wù chē" },
      { hanzi: "收银台", pinyin: "shōu yín tái" },
      { hanzi: "顾客", pinyin: "gù kè" }
    ],
    items: [
      { hanzi: "苹果", pinyin: "píng guǒ" },
      { hanzi: "牛奶", pinyin: "niú nǎi" },
      { hanzi: "面包", pinyin: "miàn bāo" },
      { hanzi: "鸡蛋", pinyin: "jī dàn" },
      { hanzi: "香蕉", pinyin: "xiāng jiāo" },
      { hanzi: "饼干", pinyin: "bǐng gān" },
      { hanzi: "果汁", pinyin: "guǒ zhī" }
    ],
    env: [
      { hanzi: "出口", pinyin: "chū kǒu" },
      { hanzi: "入口", pinyin: "rù kǒu" },
      { hanzi: "灯", pinyin: "dēng" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "促销", pinyin: "cù xiāo" }
    ]
  },

  "医院": {
    core: [
      { hanzi: "医生", pinyin: "yī shēng" },
      { hanzi: "护士", pinyin: "hù shì" },
      { hanzi: "病人", pinyin: "bìng rén" },
      { hanzi: "病床", pinyin: "bìng chuáng" },
      { hanzi: "诊室", pinyin: "zhěn shì" }
    ],
    items: [
      { hanzi: "药瓶", pinyin: "yào píng" },
      { hanzi: "听诊器", pinyin: "tīng zhěn qì" },
      { hanzi: "体温计", pinyin: "tǐ wēn jì" },
      { hanzi: "针筒", pinyin: "zhēn tǒng" },
      { hanzi: "药片", pinyin: "yào piàn" },
      { hanzi: "绷带", pinyin: "bēng dài" },
      { hanzi: "口罩", pinyin: "kǒu zhào" }
    ],
    env: [
      { hanzi: "挂号", pinyin: "guà hào" },
      { hanzi: "急诊", pinyin: "jí zhěn" },
      { hanzi: "药房", pinyin: "yào fáng" },
      { hanzi: "走廊", pinyin: "zǒu láng" },
      { hanzi: "病房", pinyin: "bìng fáng" }
    ]
  },

  "公园": {
    core: [
      { hanzi: "滑梯", pinyin: "huá tī" },
      { hanzi: "秋千", pinyin: "qiū qiān" },
      { hanzi: "长椅", pinyin: "cháng yǐ" },
      { hanzi: "喷泉", pinyin: "pēn quán" },
      { hanzi: "花坛", pinyin: "huā tán" }
    ],
    items: [
      { hanzi: "风筝", pinyin: "fēng zhēng" },
      { hanzi: "皮球", pinyin: "pí qiú" },
      { hanzi: "滑板车", pinyin: "huá bǎn chē" },
      { hanzi: "气球", pinyin: "qì qiú" },
      { hanzi: "野餐垫", pinyin: "yě cān diàn" },
      { hanzi: "鸟笼", pinyin: "niǎo lóng" },
      { hanzi: "蝴蝶", pinyin: "hú dié" }
    ],
    env: [
      { hanzi: "大树", pinyin: "dà shù" },
      { hanzi: "草地", pinyin: "cǎo dì" },
      { hanzi: "小路", pinyin: "xiǎo lù" },
      { hanzi: "凉亭", pinyin: "liáng tíng" },
      { hanzi: "湖泊", pinyin: "hú pō" }
    ]
  },

  "学校": {
    core: [
      { hanzi: "老师", pinyin: "lǎo shī" },
      { hanzi: "学生", pinyin: "xué shēng" },
      { hanzi: "黑板", pinyin: "hēi bǎn" },
      { hanzi: "课桌", pinyin: "kè zhuō" },
      { hanzi: "讲台", pinyin: "jiǎng tái" }
    ],
    items: [
      { hanzi: "书本", pinyin: "shū běn" },
      { hanzi: "铅笔", pinyin: "qiān bǐ" },
      { hanzi: "橡皮", pinyin: "xiàng pí" },
      { hanzi: "书包", pinyin: "shū bāo" },
      { hanzi: "尺子", pinyin: "chǐ zi" },
      { hanzi: "粉笔", pinyin: "fěn bǐ" },
      { hanzi: "作业本", pinyin: "zuò yè běn" }
    ],
    env: [
      { hanzi: "教室", pinyin: "jiào shì" },
      { hanzi: "操场", pinyin: "cāo chǎng" },
      { hanzi: "图书馆", pinyin: "tú shū guǎn" },
      { hanzi: "走廊", pinyin: "zǒu láng" },
      { hanzi: "校门", pinyin: "xiào mén" }
    ]
  },

  "动物园": {
    core: [
      { hanzi: "大象", pinyin: "dà xiàng" },
      { hanzi: "长颈鹿", pinyin: "cháng jǐng lù" },
      { hanzi: "猴子", pinyin: "hóu zi" },
      { hanzi: "老虎", pinyin: "lǎo hǔ" },
      { hanzi: "狮子", pinyin: "shī zi" }
    ],
    items: [
      { hanzi: "熊猫", pinyin: "xióng māo" },
      { hanzi: "斑马", pinyin: "bān mǎ" },
      { hanzi: "企鹅", pinyin: "qǐ é" },
      { hanzi: "孔雀", pinyin: "kǒng què" },
      { hanzi: "袋鼠", pinyin: "dài shǔ" },
      { hanzi: "河马", pinyin: "hé mǎ" },
      { hanzi: "鳄鱼", pinyin: "è yú" }
    ],
    env: [
      { hanzi: "笼子", pinyin: "lóng zi" },
      { hanzi: "水池", pinyin: "shuǐ chí" },
      { hanzi: "假山", pinyin: "jiǎ shān" },
      { hanzi: "围栏", pinyin: "wéi lán" },
      { hanzi: "售票处", pinyin: "shòu piào chù" }
    ]
  },

  "农场": {
    core: [
      { hanzi: "农民", pinyin: "nóng mín" },
      { hanzi: "拖拉机", pinyin: "tuō lā jī" },
      { hanzi: "谷仓", pinyin: "gǔ cāng" },
      { hanzi: "牛棚", pinyin: "niú péng" },
      { hanzi: "鸡舍", pinyin: "jī shè" }
    ],
    items: [
      { hanzi: "奶牛", pinyin: "nǎi niú" },
      { hanzi: "小鸡", pinyin: "xiǎo jī" },
      { hanzi: "猪", pinyin: "zhū" },
      { hanzi: "羊", pinyin: "yáng" },
      { hanzi: "鸭子", pinyin: "yā zi" },
      { hanzi: "麦子", pinyin: "mài zi" },
      { hanzi: "玉米", pinyin: "yù mǐ" }
    ],
    env: [
      { hanzi: "田地", pinyin: "tián dì" },
      { hanzi: "栅栏", pinyin: "zhà lán" },
      { hanzi: "风车", pinyin: "fēng chē" },
      { hanzi: "小河", pinyin: "xiǎo hé" },
      { hanzi: "果园", pinyin: "guǒ yuán" }
    ]
  },

  "餐厅": {
    core: [
      { hanzi: "厨师", pinyin: "chú shī" },
      { hanzi: "服务员", pinyin: "fú wù yuán" },
      { hanzi: "餐桌", pinyin: "cān zhuō" },
      { hanzi: "菜单", pinyin: "cài dān" },
      { hanzi: "收银台", pinyin: "shōu yín tái" }
    ],
    items: [
      { hanzi: "碗", pinyin: "wǎn" },
      { hanzi: "筷子", pinyin: "kuài zi" },
      { hanzi: "勺子", pinyin: "sháo zi" },
      { hanzi: "盘子", pinyin: "pán zi" },
      { hanzi: "杯子", pinyin: "bēi zi" },
      { hanzi: "餐巾", pinyin: "cān jīn" },
      { hanzi: "叉子", pinyin: "chā zi" }
    ],
    env: [
      { hanzi: "厨房", pinyin: "chú fáng" },
      { hanzi: "门口", pinyin: "mén kǒu" },
      { hanzi: "窗户", pinyin: "chuāng hù" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "装饰画", pinyin: "zhuāng shì huà" }
    ]
  },

  "图书馆": {
    core: [
      { hanzi: "图书管理员", pinyin: "tú shū guǎn lǐ yuán" },
      { hanzi: "书架", pinyin: "shū jià" },
      { hanzi: "阅览桌", pinyin: "yuè lǎn zhuō" },
      { hanzi: "借书台", pinyin: "jiè shū tái" },
      { hanzi: "电脑", pinyin: "diàn nǎo" }
    ],
    items: [
      { hanzi: "绘本", pinyin: "huì běn" },
      { hanzi: "故事书", pinyin: "gù shì shū" },
      { hanzi: "杂志", pinyin: "zá zhì" },
      { hanzi: "书签", pinyin: "shū qiān" },
      { hanzi: "眼镜", pinyin: "yǎn jìng" },
      { hanzi: "书包", pinyin: "shū bāo" },
      { hanzi: "借书证", pinyin: "jiè shū zhèng" }
    ],
    env: [
      { hanzi: "安静", pinyin: "ān jìng" },
      { hanzi: "书架区", pinyin: "shū jià qū" },
      { hanzi: "阅读区", pinyin: "yuè dú qū" },
      { hanzi: "窗户", pinyin: "chuāng hù" },
      { hanzi: "空调", pinyin: "kōng tiáo" }
    ]
  },

  "水果店": {
    core: [
      { hanzi: "店主", pinyin: "diàn zhǔ" },
      { hanzi: "水果摊", pinyin: "shuǐ guǒ tān" },
      { hanzi: "电子秤", pinyin: "diàn zǐ chèng" },
      { hanzi: "购物篮", pinyin: "gòu wù lán" },
      { hanzi: "价签", pinyin: "jià qiān" }
    ],
    items: [
      { hanzi: "西瓜", pinyin: "xī guā" },
      { hanzi: "葡萄", pinyin: "pú tao" },
      { hanzi: "草莓", pinyin: "cǎo méi" },
      { hanzi: "橙子", pinyin: "chéng zi" },
      { hanzi: "桃子", pinyin: "táo zi" },
      { hanzi: "梨", pinyin: "lí" },
      { hanzi: "芒果", pinyin: "máng guǒ" }
    ],
    env: [
      { hanzi: "店门", pinyin: "diàn mén" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "保鲜柜", pinyin: "bǎo xiān guì" },
      { hanzi: "货架", pinyin: "huò jià" },
      { hanzi: "收银台", pinyin: "shōu yín tái" }
    ]
  },

  "消防站": {
    core: [
      { hanzi: "消防员", pinyin: "xiāo fáng yuán" },
      { hanzi: "消防车", pinyin: "xiāo fáng chē" },
      { hanzi: "消防栓", pinyin: "xiāo fáng shuān" },
      { hanzi: "云梯", pinyin: "yún tī" },
      { hanzi: "警报器", pinyin: "jǐng bào qì" }
    ],
    items: [
      { hanzi: "水管", pinyin: "shuǐ guǎn" },
      { hanzi: "头盔", pinyin: "tóu kuī" },
      { hanzi: "灭火器", pinyin: "miè huǒ qì" },
      { hanzi: "对讲机", pinyin: "duì jiǎng jī" },
      { hanzi: "消防靴", pinyin: "xiāo fáng xuē" },
      { hanzi: "手套", pinyin: "shǒu tào" },
      { hanzi: "梯子", pinyin: "tī zi" }
    ],
    env: [
      { hanzi: "车库", pinyin: "chē kù" },
      { hanzi: "训练场", pinyin: "xùn liàn chǎng" },
      { hanzi: "值班室", pinyin: "zhí bān shì" },
      { hanzi: "红旗", pinyin: "hóng qí" },
      { hanzi: "大门", pinyin: "dà mén" }
    ]
  },

  "警察局": {
    core: [
      { hanzi: "警察", pinyin: "jǐng chá" },
      { hanzi: "警车", pinyin: "jǐng chē" },
      { hanzi: "办公桌", pinyin: "bàn gōng zhuō" },
      { hanzi: "档案柜", pinyin: "dàng àn guì" },
      { hanzi: "警徽", pinyin: "jǐng huī" }
    ],
    items: [
      { hanzi: "警帽", pinyin: "jǐng mào" },
      { hanzi: "手铐", pinyin: "shǒu kào" },
      { hanzi: "对讲机", pinyin: "duì jiǎng jī" },
      { hanzi: "警棍", pinyin: "jǐng gùn" },
      { hanzi: "证件", pinyin: "zhèng jiàn" },
      { hanzi: "笔记本", pinyin: "bǐ jì běn" },
      { hanzi: "电脑", pinyin: "diàn nǎo" }
    ],
    env: [
      { hanzi: "大厅", pinyin: "dà tīng" },
      { hanzi: "审讯室", pinyin: "shěn xùn shì" },
      { hanzi: "监控", pinyin: "jiān kòng" },
      { hanzi: "门口", pinyin: "mén kǒu" },
      { hanzi: "国徽", pinyin: "guó huī" }
    ]
  },

  "游乐场": {
    core: [
      { hanzi: "旋转木马", pinyin: "xuán zhuǎn mù mǎ" },
      { hanzi: "摩天轮", pinyin: "mó tiān lún" },
      { hanzi: "过山车", pinyin: "guò shān chē" },
      { hanzi: "碰碰车", pinyin: "pèng pèng chē" },
      { hanzi: "售票处", pinyin: "shòu piào chù" }
    ],
    items: [
      { hanzi: "气球", pinyin: "qì qiú" },
      { hanzi: "棉花糖", pinyin: "mián hua táng" },
      { hanzi: "爆米花", pinyin: "bào mǐ huā" },
      { hanzi: "冰激凌", pinyin: "bīng jī líng" },
      { hanzi: "玩具", pinyin: "wán jù" },
      { hanzi: "门票", pinyin: "mén piào" },
      { hanzi: "小火车", pinyin: "xiǎo huǒ chē" }
    ],
    env: [
      { hanzi: "入口", pinyin: "rù kǒu" },
      { hanzi: "彩旗", pinyin: "cǎi qí" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "座椅", pinyin: "zuò yǐ" },
      { hanzi: "围栏", pinyin: "wéi lán" }
    ]
  },

  "海边": {
    core: [
      { hanzi: "沙滩", pinyin: "shā tān" },
      { hanzi: "大海", pinyin: "dà hǎi" },
      { hanzi: "太阳伞", pinyin: "tài yáng sǎn" },
      { hanzi: "救生员", pinyin: "jiù shēng yuán" },
      { hanzi: "冲浪板", pinyin: "chōng làng bǎn" }
    ],
    items: [
      { hanzi: "贝壳", pinyin: "bèi ké" },
      { hanzi: "螃蟹", pinyin: "páng xiè" },
      { hanzi: "海星", pinyin: "hǎi xīng" },
      { hanzi: "游泳圈", pinyin: "yóu yǒng quān" },
      { hanzi: "沙滩球", pinyin: "shā tān qiú" },
      { hanzi: "沙桶", pinyin: "shā tǒng" },
      { hanzi: "遮阳帽", pinyin: "zhē yáng mào" }
    ],
    env: [
      { hanzi: "海浪", pinyin: "hǎi làng" },
      { hanzi: "椰子树", pinyin: "yē zi shù" },
      { hanzi: "岩石", pinyin: "yán shí" },
      { hanzi: "灯塔", pinyin: "dēng tǎ" },
      { hanzi: "蓝天", pinyin: "lán tiān" }
    ]
  },

  "森林": {
    core: [
      { hanzi: "大树", pinyin: "dà shù" },
      { hanzi: "小溪", pinyin: "xiǎo xī" },
      { hanzi: "木桥", pinyin: "mù qiáo" },
      { hanzi: "树洞", pinyin: "shù dòng" },
      { hanzi: "蘑菇", pinyin: "mó gu" }
    ],
    items: [
      { hanzi: "松鼠", pinyin: "sōng shǔ" },
      { hanzi: "小鸟", pinyin: "xiǎo niǎo" },
      { hanzi: "兔子", pinyin: "tù zi" },
      { hanzi: "野花", pinyin: "yě huā" },
      { hanzi: "浆果", pinyin: "jiāng guǒ" },
      { hanzi: "树叶", pinyin: "shù yè" },
      { hanzi: "蜗牛", pinyin: "wō niú" }
    ],
    env: [
      { hanzi: "草地", pinyin: "cǎo dì" },
      { hanzi: "山丘", pinyin: "shān qiū" },
      { hanzi: "阳光", pinyin: "yáng guāng" },
      { hanzi: "小路", pinyin: "xiǎo lù" },
      { hanzi: "石头", pinyin: "shí tou" }
    ]
  },

  "博物馆": {
    core: [
      { hanzi: "讲解员", pinyin: "jiǎng jiě yuán" },
      { hanzi: "展柜", pinyin: "zhǎn guì" },
      { hanzi: "恐龙化石", pinyin: "kǒng lóng huà shí" },
      { hanzi: "古董", pinyin: "gǔ dǒng" },
      { hanzi: "门票", pinyin: "mén piào" }
    ],
    items: [
      { hanzi: "陶罐", pinyin: "táo guàn" },
      { hanzi: "铜镜", pinyin: "tóng jìng" },
      { hanzi: "玉器", pinyin: "yù qì" },
      { hanzi: "字画", pinyin: "zì huà" },
      { hanzi: "模型", pinyin: "mó xíng" },
      { hanzi: "标本", pinyin: "biāo běn" },
      { hanzi: "雕像", pinyin: "diāo xiàng" }
    ],
    env: [
      { hanzi: "大厅", pinyin: "dà tīng" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "展厅", pinyin: "zhǎn tīng" },
      { hanzi: "指示牌", pinyin: "zhǐ shì pái" },
      { hanzi: "入口", pinyin: "rù kǒu" }
    ]
  },

  "体育馆": {
    core: [
      { hanzi: "篮球场", pinyin: "lán qiú chǎng" },
      { hanzi: "观众席", pinyin: "guān zhòng xí" },
      { hanzi: "记分牌", pinyin: "jì fēn pái" },
      { hanzi: "裁判", pinyin: "cái pàn" },
      { hanzi: "运动员", pinyin: "yùn dòng yuán" }
    ],
    items: [
      { hanzi: "篮球", pinyin: "lán qiú" },
      { hanzi: "足球", pinyin: "zú qiú" },
      { hanzi: "羽毛球", pinyin: "yǔ máo qiú" },
      { hanzi: "网球", pinyin: "wǎng qiú" },
      { hanzi: "跳绳", pinyin: "tiào shéng" },
      { hanzi: "奖杯", pinyin: "jiǎng bēi" },
      { hanzi: "奖牌", pinyin: "jiǎng pái" }
    ],
    env: [
      { hanzi: "跑道", pinyin: "pǎo dào" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "大门", pinyin: "dà mén" },
      { hanzi: "看台", pinyin: "kàn tái" },
      { hanzi: "国旗", pinyin: "guó qí" }
    ]
  },

  "电影院": {
    core: [
      { hanzi: "银幕", pinyin: "yín mù" },
      { hanzi: "放映机", pinyin: "fàng yìng jī" },
      { hanzi: "售票台", pinyin: "shòu piào tái" },
      { hanzi: "检票口", pinyin: "jiǎn piào kǒu" },
      { hanzi: "座位", pinyin: "zuò wèi" }
    ],
    items: [
      { hanzi: "爆米花", pinyin: "bào mǐ huā" },
      { hanzi: "可乐", pinyin: "kě lè" },
      { hanzi: "电影票", pinyin: "diàn yǐng piào" },
      { hanzi: "3D眼镜", pinyin: "sān d yǎn jìng" },
      { hanzi: "海报", pinyin: "hǎi bào" },
      { hanzi: "饮料", pinyin: "yǐn liào" },
      { hanzi: "零食", pinyin: "líng shí" }
    ],
    env: [
      { hanzi: "大厅", pinyin: "dà tīng" },
      { hanzi: "走廊", pinyin: "zǒu láng" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "音响", pinyin: "yīn xiǎng" },
      { hanzi: "出口", pinyin: "chū kǒu" }
    ]
  },

  "邮局": {
    core: [
      { hanzi: "邮递员", pinyin: "yóu dì yuán" },
      { hanzi: "柜台", pinyin: "guì tái" },
      { hanzi: "邮筒", pinyin: "yóu tǒng" },
      { hanzi: "邮票", pinyin: "yóu piào" },
      { hanzi: "快递车", pinyin: "kuài dì chē" }
    ],
    items: [
      { hanzi: "信封", pinyin: "xìn fēng" },
      { hanzi: "包裹", pinyin: "bāo guǒ" },
      { hanzi: "明信片", pinyin: "míng xìn piàn" },
      { hanzi: "快递盒", pinyin: "kuài dì hé" },
      { hanzi: "印章", pinyin: "yìn zhāng" },
      { hanzi: "信纸", pinyin: "xìn zhǐ" },
      { hanzi: "快递单", pinyin: "kuài dì dān" }
    ],
    env: [
      { hanzi: "门口", pinyin: "mén kǒu" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "货架", pinyin: "huò jià" },
      { hanzi: "电子秤", pinyin: "diàn zǐ chèng" },
      { hanzi: "电脑", pinyin: "diàn nǎo" }
    ]
  },

  "面包房": {
    core: [
      { hanzi: "面包师", pinyin: "miàn bāo shī" },
      { hanzi: "烤箱", pinyin: "kǎo xiāng" },
      { hanzi: "展示柜", pinyin: "zhǎn shì guì" },
      { hanzi: "收银台", pinyin: "shōu yín tái" },
      { hanzi: "面包架", pinyin: "miàn bāo jià" }
    ],
    items: [
      { hanzi: "面包", pinyin: "miàn bāo" },
      { hanzi: "蛋糕", pinyin: "dàn gāo" },
      { hanzi: "甜甜圈", pinyin: "tián tián quān" },
      { hanzi: "饼干", pinyin: "bǐng gān" },
      { hanzi: "牛角包", pinyin: "niú jiǎo bāo" },
      { hanzi: "奶油", pinyin: "nǎi yóu" },
      { hanzi: "巧克力", pinyin: "qiǎo kè lì" }
    ],
    env: [
      { hanzi: "店门", pinyin: "diàn mén" },
      { hanzi: "橱窗", pinyin: "chú chuāng" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "香味", pinyin: "xiāng wèi" }
    ]
  },

  "花店": {
    core: [
      { hanzi: "花艺师", pinyin: "huā yì shī" },
      { hanzi: "花架", pinyin: "huā jià" },
      { hanzi: "花瓶", pinyin: "huā píng" },
      { hanzi: "收银台", pinyin: "shōu yín tái" },
      { hanzi: "包装台", pinyin: "bāo zhuāng tái" }
    ],
    items: [
      { hanzi: "玫瑰", pinyin: "méi gui" },
      { hanzi: "百合", pinyin: "bǎi hé" },
      { hanzi: "康乃馨", pinyin: "kāng nǎi xīn" },
      { hanzi: "向日葵", pinyin: "xiàng rì kuí" },
      { hanzi: "满天星", pinyin: "mǎn tiān xīng" },
      { hanzi: "蝴蝶兰", pinyin: "hú dié lán" },
      { hanzi: "绿萝", pinyin: "lǜ luó" }
    ],
    env: [
      { hanzi: "店门", pinyin: "diàn mén" },
      { hanzi: "橱窗", pinyin: "chú chuāng" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "花盆", pinyin: "huā pén" },
      { hanzi: "喷壶", pinyin: "pēn hú" }
    ]
  },

  "菜市场": {
    core: [
      { hanzi: "摊主", pinyin: "tān zhǔ" },
      { hanzi: "菜摊", pinyin: "cài tān" },
      { hanzi: "电子秤", pinyin: "diàn zǐ chèng" },
      { hanzi: "购物袋", pinyin: "gòu wù dài" },
      { hanzi: "顾客", pinyin: "gù kè" }
    ],
    items: [
      { hanzi: "白菜", pinyin: "bái cài" },
      { hanzi: "西红柿", pinyin: "xī hóng shì" },
      { hanzi: "土豆", pinyin: "tǔ dòu" },
      { hanzi: "黄瓜", pinyin: "huáng guā" },
      { hanzi: "茄子", pinyin: "qié zi" },
      { hanzi: "青椒", pinyin: "qīng jiāo" },
      { hanzi: "豆角", pinyin: "dòu jiǎo" }
    ],
    env: [
      { hanzi: "通道", pinyin: "tōng dào" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "大门", pinyin: "dà mén" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "价签", pinyin: "jià qiān" }
    ]
  },

  "公交车站": {
    core: [
      { hanzi: "公交车", pinyin: "gōng jiāo chē" },
      { hanzi: "站台", pinyin: "zhàn tái" },
      { hanzi: "站牌", pinyin: "zhàn pái" },
      { hanzi: "司机", pinyin: "sī jī" },
      { hanzi: "乘客", pinyin: "chéng kè" }
    ],
    items: [
      { hanzi: "公交卡", pinyin: "gōng jiāo kǎ" },
      { hanzi: "座椅", pinyin: "zuò yǐ" },
      { hanzi: "背包", pinyin: "bēi bāo" },
      { hanzi: "行李箱", pinyin: "xíng li xiāng" },
      { hanzi: "雨伞", pinyin: "yǔ sǎn" },
      { hanzi: "手机", pinyin: "shǒu jī" },
      { hanzi: "水瓶", pinyin: "shuǐ píng" }
    ],
    env: [
      { hanzi: "遮雨棚", pinyin: "zhē yǔ péng" },
      { hanzi: "垃圾桶", pinyin: "lā jī tǒng" },
      { hanzi: "广告牌", pinyin: "guǎng gào pái" },
      { hanzi: "人行道", pinyin: "rén xíng dào" },
      { hanzi: "红绿灯", pinyin: "hóng lǜ dēng" }
    ]
  },

  "理发店": {
    core: [
      { hanzi: "理发师", pinyin: "lǐ fà shī" },
      { hanzi: "理发椅", pinyin: "lǐ fà yǐ" },
      { hanzi: "镜子", pinyin: "jìng zi" },
      { hanzi: "洗发台", pinyin: "xǐ fà tái" },
      { hanzi: "收银台", pinyin: "shōu yín tái" }
    ],
    items: [
      { hanzi: "剪刀", pinyin: "jiǎn dāo" },
      { hanzi: "梳子", pinyin: "shū zi" },
      { hanzi: "吹风机", pinyin: "chuī fēng jī" },
      { hanzi: "剃刀", pinyin: "tì dāo" },
      { hanzi: "围布", pinyin: "wéi bù" },
      { hanzi: "发胶", pinyin: "fà jiāo" },
      { hanzi: "洗发水", pinyin: "xǐ fà shuǐ" }
    ],
    env: [
      { hanzi: "店门", pinyin: "diàn mén" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "空调", pinyin: "kōng tiáo" },
      { hanzi: "等候区", pinyin: "děng hòu qū" }
    ]
  }
};

// 根据主题获取词汇（支持模糊匹配）
function getVocabulary(theme) {
  // 精确匹配
  if (VOCABULARY[theme]) {
    return JSON.parse(JSON.stringify(VOCABULARY[theme]));
  }

  // 模糊匹配
  const keys = Object.keys(VOCABULARY);
  for (const key of keys) {
    if (key.includes(theme) || theme.includes(key)) {
      return JSON.parse(JSON.stringify(VOCABULARY[key]));
    }
  }

  // 返回默认词汇（通用场景）
  return {
    core: [
      { hanzi: "人物", pinyin: "rén wù" },
      { hanzi: "场景", pinyin: "chǎng jǐng" },
      { hanzi: "物品", pinyin: "wù pǐn" },
      { hanzi: "设施", pinyin: "shè shī" },
      { hanzi: "背景", pinyin: "bèi jǐng" }
    ],
    items: [
      { hanzi: "工具", pinyin: "gōng jù" },
      { hanzi: "材料", pinyin: "cái liào" },
      { hanzi: "产品", pinyin: "chǎn pǐn" },
      { hanzi: "食物", pinyin: "shí wù" },
      { hanzi: "玩具", pinyin: "wán jù" },
      { hanzi: "书本", pinyin: "shū běn" },
      { hanzi: "装饰", pinyin: "zhuāng shì" }
    ],
    env: [
      { hanzi: "入口", pinyin: "rù kǒu" },
      { hanzi: "出口", pinyin: "chū kǒu" },
      { hanzi: "灯光", pinyin: "dēng guāng" },
      { hanzi: "招牌", pinyin: "zhāo pái" },
      { hanzi: "墙面", pinyin: "qiáng miàn" }
    ]
  };
}

// 获取所有可用主题
function getAvailableThemes() {
  return Object.keys(VOCABULARY);
}
