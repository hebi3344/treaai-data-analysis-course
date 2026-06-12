export interface ChapterSection {
  title: string;
  content: string;
  tips?: string[];
  code?: string;
  codeExplanation?: string[];
}

export interface PracticeQuestion {
  type: 'choice' | 'judge' | 'code' | 'analysis';
  question: string;
  options?: string[];
  answer: string | string[];
  explanation: string;
}

export interface Chapter {
  id: string;
  title: string;
  learningObjectives: string[];
  prerequisites: string[];
  sections: ChapterSection[];
  practiceQuestions: PracticeQuestion[];
  hasPractice: boolean;
  hasExercise: boolean;
  practiceCode: string;
  exercise: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  skills: string[];
  scenario: string;
  difficulty: '入门' | '进阶' | '实战';
  hasPython: boolean;
  chapters: Chapter[];
  finalProject?: {
    title: string;
    description: string;
    requirements: string[];
    dataDescription: string;
    steps: string[];
    referenceAnswer: string;
  };
}

export const courses: Course[] = [
  {
    id: '1',
    title: '商务数据基础处理实战',
    description: '掌握基础Excel数据处理技能，无需编程就能完成商务数据整理、汇总和基础分析',
    skills: ['Excel数据导入', '数据清洗', '数据透视表', '基础图表'],
    scenario: '企业日常办公数据处理场景',
    difficulty: '入门',
    hasPython: false,
    chapters: [
      {
        id: '1-1',
        title: '商务数据基础认知',
        learningObjectives: ['了解商务数据的类型和结构', '掌握Excel基本界面操作', '学会设置数据格式', '理解数据质量标准'],
        prerequisites: ['电脑基础操作', 'Excel软件安装'],
        sections: [
          {
            title: '学习目标',
            content: '本章将帮助你建立对商务数据的基础认知，学会使用Excel处理基础数据任务。学完本章后，你将能够识别常见的数据类型、操作Excel界面、设置数据格式、判断数据质量。'
          },
          {
            title: '知识点精讲',
            content: '数据类型：数据是商务分析的基础，常见的数据类型包括：数值型数据（用于表示数量，如销售额、数量、金额等）、文本型数据（用于表示名称、描述等非数值信息）、日期型数据（用于表示时间信息）。数据结构：数据通常以表格形式存储，包含行（记录）和列（字段）。数据质量标准：好的数据应该具备完整性、准确性、一致性、唯一性。',
            tips: ['小提示：Excel中如果数字显示为###，说明列宽不够，双击列分隔线自动调整宽度。', '小提示：选中单元格后按Ctrl+1可以快速打开格式设置窗口。', '小提示：使用Ctrl+D可以向下填充相同内容，非常方便！']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某零售公司每月需要整理各门店的销售数据，包括产品名称、销售日期、销售数量、单价、销售额等字段。问题：销售经理收到了5家门店发来的Excel表格，格式不一，日期格式、金额格式、产品名称格式都不统一。分析目标：将这些分散的数据整理成一份统一格式的销售报表，便于后续分析。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：打开Excel软件。步骤2：认识Excel界面，包括标题栏、菜单栏、工具栏、编辑区、名称框、公式栏。步骤3：创建销售数据表格，输入表头。步骤4：设置数据格式，如日期格式、数值格式。步骤5：美化表格，设置表头样式。',
            tips: ['快捷键：Ctrl+B加粗，Ctrl+I斜体，Ctrl+U下划线', '双击列标右侧边框可以自动调整列宽', '选中多行/列后输入内容，按Ctrl+Enter可以同时填充']
          },
          {
            title: '技能总结',
            content: '1. 掌握了三种基本数据类型：数值型、文本型、日期型。2. 学会了Excel界面的基本操作。3. 能够创建规范的数据表格。4. 学会设置单元格格式。5. 了解数据质量的重要性。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '以下哪项属于数值型数据？',
            options: ['产品名称', '销售日期', '销售金额', '客户姓名'],
            answer: '销售金额',
            explanation: '销售金额是可以进行数学运算的数值，属于数值型数据。产品名称和客户姓名是文本型，销售日期是日期型。'
          },
          {
            type: 'judge',
            question: '文本型数据可以直接进行加法运算。',
            answer: '错误',
            explanation: '文本型数据不能直接进行数学运算，需要先转换为数值型。'
          },
          {
            type: 'analysis',
            question: '如果你收到一份销售数据，发现日期格式混乱，有多种格式，你会怎么处理？',
            answer: '1. 选中日期列；2. 使用数据菜单中的分列功能；3. 选择日期格式进行统一转换；4. 检查转换结果确保正确。',
            explanation: '通过分列功能可以批量统一日期格式，确保数据一致性。'
          }
        ],
        hasPractice: false,
        hasExercise: true,
        practiceCode: '',
        exercise: '创建包含产品名称、销售日期、销售数量、单价、销售额的表格，输入10条模拟销售数据，并设置正确的单元格格式。'
      },
      {
        id: '1-2',
        title: '数据清洗与整理',
        learningObjectives: ['识别重复数据并删除', '处理缺失值', '统一数据格式', '使用数据验证'],
        prerequisites: ['Excel基础操作', '数据类型认知'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习数据清洗的核心技能。学完本章后，你将能够识别并删除重复数据、处理缺失值、统一数据格式、验证数据准确性。'
          },
          {
            title: '知识点精讲',
            content: '重复数据处理：重复数据会导致分析结果不准确。可以使用删除重复值功能，选择判断重复的列。缺失值处理：常见方法有删除法、填充法、标记法。格式统一：确保同一列数据格式一致，包括日期、金额、文本大小写等。',
            tips: ['小提示：删除重复值前最好先复制一份数据备份，防止误删。', '小提示：使用Ctrl+G定位条件可以快速找到空值。', '小提示：日期格式转换失败时，检查是否有特殊字符。']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司收到了一份包含500条记录的客户调查问卷数据。问题：存在重复提交的问卷、部分客户没有填写年龄、性别字段有多种写法、收入字段有的填数字有的填保密。分析目标：清洗这份数据，确保数据质量达标。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：删除重复值，选中数据区域，点击数据选项卡，点击删除重复值。步骤2：处理缺失值，使用定位条件找到空值，选择填充策略。步骤3：统一格式，使用查找替换功能统一文本格式。步骤4：数据验证，设置数据类型限制。',
            tips: ['快捷键：Ctrl+H打开查找替换', '使用数据验证可以提前防止错误数据输入', '对于规律性缺失，可以用公式填充。']
          },
          {
            title: '技能总结',
            content: '1. 掌握删除重复值的方法。2. 学会多种缺失值处理策略。3. 能够统一数据格式。4. 学会使用数据验证功能。5. 理解数据清洗对分析结果的重要性。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '处理缺失值时，如果是连续的时间序列数据，最合适的方法是？',
            options: ['直接删除', '用平均值填充', '用前后值插值', '标记为缺失'],
            answer: '用前后值插值',
            explanation: '时间序列数据具有连续性，用前后值插值可以保持数据的时序特性。'
          },
          {
            type: 'judge',
            question: '删除重复值时，系统会自动保留最后一条记录。',
            answer: '错误',
            explanation: '删除重复值时，系统默认保留第一条记录，但可以在选项中调整。'
          },
          {
            type: 'analysis',
            question: '一份销售数据表中，销售额字段存在大量缺失值，你会怎么处理？',
            answer: '1. 先分析缺失原因；2. 如果缺失比例高，考虑删除该列；3. 如果缺失比例低，用平均值或中位数填充；4. 记录处理方式以便后续追溯。',
            explanation: '处理缺失值需要根据具体情况选择合适的策略。'
          }
        ],
        hasPractice: false,
        hasExercise: true,
        practiceCode: '',
        exercise: '对包含50条数据的客户表格进行清洗：删除重复记录、处理缺失值、统一格式。'
      },
      {
        id: '1-3',
        title: '数据透视表实战',
        learningObjectives: ['创建数据透视表', '设置行标签和值字段', '进行数据汇总计算', '创建数据透视图'],
        prerequisites: ['Excel基础操作', '数据整理技能'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习数据透视表的使用方法。学完本章后，你将能够创建数据透视表、进行多维度数据汇总、计算各类统计指标、生成数据透视图。'
          },
          {
            title: '知识点精讲',
            content: '数据透视表是Excel中强大的数据分析工具，可以快速对大量数据进行汇总和分析。核心概念包括行标签、列标签、值字段、值汇总方式。数据透视表的优势在于快速汇总大量数据、支持多维度交叉分析、灵活调整分析视角、操作简单直观。',
            tips: ['小提示：创建透视表前确保数据源第一行是表头。', '小提示：双击透视表中的数值可以查看原始数据明细。', '小提示：使用切片器可以快速筛选透视表数据。']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某零售公司有一份包含1000条销售记录的数据表。问题：销售经理需要快速了解各门店的总销售额、各产品类别的销售情况、门店和品类的交叉分析、月度销售趋势。分析目标：创建数据透视表快速完成以上分析。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：选择数据源，选中数据区域，点击插入选项卡，点击数据透视表。步骤2：设置透视表字段，将字段拖到行、列、值区域。步骤3：调整值字段设置，选择汇总方式和数字格式。步骤4：创建数据透视图。步骤5：添加切片器进行筛选。',
            tips: ['快捷键：Alt+D+P快速打开数据透视表向导', '可以拖动字段到不同区域调整分析维度', '右键透视表可以刷新数据或更改数据源']
          },
          {
            title: '技能总结',
            content: '1. 掌握数据透视表的创建方法。2. 学会设置行、列、值字段。3. 理解不同汇总方式的应用场景。4. 能够创建数据透视图。5. 学会使用切片器进行筛选。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '在数据透视表中，想要查看各地区不同产品类别的销售额对比，应该将地区放在哪里？',
            options: ['值区域', '行区域', '列区域', '筛选器'],
            answer: '行区域',
            explanation: '地区作为分析维度，应该放在行区域，产品类别可以放在列区域。'
          },
          {
            type: 'judge',
            question: '数据透视表创建后，如果源数据发生变化，透视表会自动更新。',
            answer: '错误',
            explanation: '源数据变化后，需要右键透视表选择刷新才能更新数据。'
          },
          {
            type: 'analysis',
            question: '如果需要分析各门店的销售数量和平均单价，如何在同一个透视表中展示？',
            answer: '1. 将门店拖到行区域；2. 将数量拖到值区域；3. 将金额拖到值区域；4. 添加计算字段计算平均单价。',
            explanation: '可以在同一个透视表中添加多个值字段，还可以创建计算字段。'
          }
        ],
        hasPractice: false,
        hasExercise: true,
        practiceCode: '',
        exercise: '创建数据透视表分析各区域销售总额和订单数量。'
      },
      {
        id: '1-4',
        title: '基础商务图表制作',
        learningObjectives: ['选择合适的图表类型', '创建基础图表', '设置图表格式', '添加图表元素'],
        prerequisites: ['Excel基础操作', '数据透视表基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习商务图表的制作方法。学完本章后，你将能够根据数据选择合适的图表类型、创建基础图表、美化图表格式、添加必要的图表元素。'
          },
          {
            title: '知识点精讲',
            content: '图表类型选择原则：折线图用于展示数据随时间的变化趋势；柱状图用于比较不同类别的数值大小；饼图用于展示各部分占总体的比例；散点图用于展示两个变量之间的关系。图表设计原则：清晰易懂、重点突出、简洁美观、信息完整。',
            tips: ['小提示：数据系列不要超过5个，否则图表会变得混乱。', '小提示：选择对比强烈的配色方案，确保可读性。', '小提示：图表标题要简洁明了，说明核心内容。']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司准备月度经营分析会议，需要制作图表展示月度销售趋势、各区域销售对比、产品类别销售占比。分析目标：创建专业的商务图表用于汇报展示。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：创建折线图展示销售趋势。步骤2：创建柱状图展示区域对比。步骤3：创建饼图展示类别占比。步骤4：美化图表，设置样式、字体、颜色方案。',
            tips: ['快捷键：F11快速创建默认图表', '双击图表元素可以快速打开格式设置', '按住Ctrl可以同时选择多个图表进行统一设置']
          },
          {
            title: '技能总结',
            content: '1. 掌握常见图表类型的适用场景。2. 学会创建折线图、柱状图、饼图。3. 能够设置图表格式和样式。4. 理解图表设计原则。5. 学会添加必要的图表元素。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '想要展示公司各部门的年度销售额对比，最合适的图表类型是？',
            options: ['折线图', '饼图', '柱状图', '散点图'],
            answer: '柱状图',
            explanation: '柱状图适合比较不同类别之间的数值大小。'
          },
          {
            type: 'judge',
            question: '饼图适合展示超过7个类别的数据。',
            answer: '错误',
            explanation: '饼图类别过多会难以区分，建议不超过5个类别。'
          },
          {
            type: 'analysis',
            question: '如果需要在同一个图表中同时展示销售额趋势和订单数量趋势，应该怎么做？',
            answer: '1. 创建组合图表；2. 将销售额作为折线图；3. 将订单数量作为柱状图；4. 使用双Y轴显示不同量纲的数据；5. 添加图例说明。',
            explanation: '组合图表可以在同一图表中展示不同类型的数据。'
          }
        ],
        hasPractice: false,
        hasExercise: true,
        practiceCode: '',
        exercise: '创建销售趋势折线图和区域对比柱状图，并进行美化设置。'
      }
    ],
    finalProject: {
      title: '企业月度销售数据分析报告',
      description: '综合运用本章所学技能，完成一份完整的月度销售数据分析报告。',
      requirements: ['整理清洗销售数据', '创建数据透视表分析', '制作分析图表', '撰写分析报告'],
      dataDescription: '提供包含1000条销售记录的Excel文件，包含日期、门店、产品类别、销售额、数量等字段。',
      steps: ['步骤1：数据清洗（删除重复、处理缺失、统一格式）', '步骤2：创建数据透视表分析各维度', '步骤3：制作销售趋势图、区域对比图、类别占比图', '步骤4：撰写分析报告，包含关键发现和建议'],
      referenceAnswer: '参考分析报告应包含数据概览、销售趋势分析、区域对比、产品类别分析、关键发现、改进建议等部分。'
    }
  },
  {
    id: '2',
    title: 'Python商务数据清洗实战',
    description: '学习使用Python的pandas库进行高效的数据清洗和预处理',
    skills: ['Python基础', 'pandas数据结构', '数据清洗', '数据转换'],
    scenario: '大规模商务数据清洗场景',
    difficulty: '入门',
    hasPython: true,
    chapters: [
      {
        id: '2-1',
        title: 'Python与pandas基础',
        learningObjectives: ['安装pandas库', '理解Series和DataFrame', '读取CSV数据', '查看数据基本信息'],
        prerequisites: ['Python基础语法', '编程环境配置'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习Python和pandas的基础知识。学完本章后，你将能够安装和导入pandas、理解Series和DataFrame数据结构、读取CSV数据文件、查看数据基本信息。'
          },
          {
            title: '知识点精讲',
            content: 'pandas是Python中用于数据处理和分析的核心库。Series是一维标签数组，类似于带标签的列表。DataFrame是二维表格数据结构，类似于Excel表格。常用的数据读取方式包括read_csv、read_excel、read_json等。',
            tips: ['小提示：安装pandas使用命令pip install pandas', '小提示：使用df.head()快速预览数据前几行', '小提示：使用df.info()查看数据结构和类型'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales_data.csv\')\nprint(df.head())\nprint(df.info())\nprint(df.shape)',
            codeExplanation: ['导入pandas库并简写为pd', '使用read_csv读取CSV文件', 'df.head()显示前5行', 'df.info()显示数据结构', 'df.shape返回数据的行数和列数']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商公司需要合并来自3个不同系统的销售数据，数据格式各不相同。问题：系统A导出的是CSV格式，系统B导出的是Excel格式，系统C导出的是JSON格式，字段名不完全一致。分析目标：将这些数据统一整合到一个DataFrame中进行分析。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：安装pandas。步骤2：导入pandas。步骤3：读取不同格式的数据。步骤4：查看数据。步骤5：合并数据。',
            tips: ['小提示：使用pip list查看已安装的库', '小提示：读取Excel需要安装openpyxl或xlrd库', '小提示：合并数据前确保字段名一致']
          },
          {
            title: '技能总结',
            content: '1. 掌握pandas的安装和导入。2. 理解Series和DataFrame数据结构。3. 学会读取CSV、Excel、JSON数据。4. 能够查看数据基本信息。5. 学会合并多个数据集。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: 'pandas中用于表示二维表格数据的结构是？',
            options: ['Series', 'DataFrame', 'List', 'Dictionary'],
            answer: 'DataFrame',
            explanation: 'DataFrame是pandas的核心数据结构，用于表示二维表格数据。'
          },
          {
            type: 'judge',
            question: 'df.head()默认显示前10行数据。',
            answer: '错误',
            explanation: 'df.head()默认显示前5行，可以传入数字指定行数。'
          },
          {
            type: 'code',
            question: '编写代码读取sales.csv文件，查看数据基本信息和前10行。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'sales.csv\')\nprint(df.info())\nprint(df.head(10))',
            explanation: '使用read_csv读取文件，info()查看结构，head(10)查看前10行。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales_data.csv\')\nprint("数据形状:", df.shape)\nprint(df.head())',
        exercise: '使用pandas读取销售数据，查看前10行和数据形状。'
      },
      {
        id: '2-2',
        title: '缺失值与重复值处理',
        learningObjectives: ['检测缺失值', '处理缺失值策略', '检测和删除重复值', '数据质量检查'],
        prerequisites: ['pandas基础', '数据结构认知'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习缺失值和重复值的处理方法。学完本章后，你将能够检测数据中的缺失值、选择合适的缺失值处理策略、检测并删除重复值、进行数据质量检查。'
          },
          {
            title: '知识点精讲',
            content: '缺失值处理：使用isnull().sum()统计每列缺失值数量，使用dropna()删除缺失值，使用fillna()填充缺失值。重复值处理：使用duplicated()检测重复值，使用drop_duplicates()删除重复值。',
            tips: ['小提示：删除缺失值前先查看缺失比例，避免丢失过多数据', '小提示：数值型数据常用均值或中位数填充', '小提示：df.drop_duplicates()默认保留第一条重复记录'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/customer_data.csv\')\nprint(df.isnull().sum())\nprint(df.duplicated().sum())\ndf_clean = df.drop_duplicates()',
            codeExplanation: ['isnull().sum()统计每列缺失值数量', 'duplicated().sum()统计重复行数', 'drop_duplicates()删除重复行']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司从CRM系统导出了10000条客户数据。问题：部分客户没有填写年龄和性别，存在重复的客户记录，部分邮箱格式不正确，手机号有多种格式。分析目标：清洗这份数据，确保数据质量达标。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取数据。步骤2：检查数据质量，查看缺失值和重复值。步骤3：处理缺失值，选择合适的填充策略。步骤4：删除重复值。步骤5：验证处理结果。',
            tips: ['小提示：dropna(how=all)只删除全部列都缺失的行', '小提示：mode()[0]获取最常见的值', '小提示：可以指定subset参数只根据某些列判断重复']
          },
          {
            title: '技能总结',
            content: '1. 掌握缺失值检测和处理方法。2. 学会多种缺失值填充策略。3. 掌握重复值检测和删除。4. 理解数据质量检查的重要性。5. 学会验证处理结果。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '对于时间序列数据中的缺失值，最合适的填充方法是？',
            options: ['用0填充', '用均值填充', '用前后值插值', '直接删除'],
            answer: '用前后值插值',
            explanation: '时间序列数据具有连续性，前后值插值可以保持数据的时序特性。'
          },
          {
            type: 'judge',
            question: 'df.drop_duplicates()会删除所有重复行，包括第一条。',
            answer: '错误',
            explanation: 'df.drop_duplicates()默认保留第一条重复记录，删除后续重复记录。'
          },
          {
            type: 'code',
            question: '编写代码统计缺失值，删除重复记录，并用中位数填充数值型缺失值。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'data.csv\')\nprint(df.isnull().sum())\ndf = df.drop_duplicates()\nnumeric_cols = df.select_dtypes(include=[\'int64\', \'float64\']).columns\ndf[numeric_cols] = df[numeric_cols].fillna(df[numeric_cols].median())',
            explanation: '先统计缺失值，然后删除重复，最后用中位数填充数值型列。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/customer_data.csv\')\nprint(df.isnull().sum())\ndf = df.drop_duplicates()\nprint(df.shape)',
        exercise: '统计缺失值，删除重复记录，填充缺失值。'
      },
      {
        id: '2-3',
        title: '数据类型转换与格式统一',
        learningObjectives: ['转换日期类型', '处理字符串数据', '数值标准化', '格式统一'],
        prerequisites: ['pandas基础', '缺失值处理'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习数据类型转换和格式统一的方法。学完本章后，你将能够转换日期类型、处理字符串数据、进行数值标准化、统一数据格式。'
          },
          {
            title: '知识点精讲',
            content: '日期类型转换：使用pd.to_datetime()转换日期，使用dt属性提取年月日。字符串处理：使用str属性进行字符串操作，如strip()、upper()、replace()等。数值标准化：清理金额字段、转换百分比等。',
            tips: ['小提示：to_datetime支持多种日期格式自动识别', '小提示：str属性提供了丰富的字符串操作方法', '小提示：使用errors=coerce处理转换失败的情况'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales_data.csv\')\ndf[\'sale_date\'] = pd.to_datetime(df[\'sale_date\'])\ndf[\'year\'] = df[\'sale_date\'].dt.year\nprint(df.dtypes)',
            codeExplanation: ['to_datetime转换日期', 'dt.year提取年份', 'dtypes查看数据类型']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司收到来自不同渠道的销售数据。问题：日期格式不统一，金额字段格式混乱，产品名称大小写不一致，地区字段有全角和半角空格。分析目标：统一数据格式，便于后续分析。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取数据。步骤2：转换日期类型。步骤3：清理金额字段。步骤4：统一文本格式。步骤5：验证结果。',
            tips: ['小提示：用str.replace配合正则表达式可以批量清理数据', '小提示：errors=coerce会将无效值转为NaN', '小提示：先转换为字符串再进行字符串操作']
          },
          {
            title: '技能总结',
            content: '1. 掌握日期类型转换方法。2. 学会字符串处理技巧。3. 能够清理和标准化数值字段。4. 学会统一文本格式。5. 理解数据格式统一的重要性。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '以下哪个方法可以将字符串日期转换为日期类型？',
            options: ['pd.to_string()', 'pd.to_datetime()', 'pd.to_date()', 'pd.convert_date()'],
            answer: 'pd.to_datetime()',
            explanation: 'pd.to_datetime()是pandas中用于日期转换的方法。'
          },
          {
            type: 'judge',
            question: '使用str.strip()只能去除字符串开头和结尾的空格。',
            answer: '正确',
            explanation: 'str.strip()去除开头和结尾的空白字符，str.replace()可以去除所有空格。'
          },
          {
            type: 'code',
            question: '编写代码转换日期类型，提取年月，清理金额字段。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf[\'year\'] = df[\'date\'].dt.year\ndf[\'month\'] = df[\'date\'].dt.month',
            explanation: '转换日期，提取年月。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales_data.csv\')\ndf[\'sale_date\'] = pd.to_datetime(df[\'sale_date\'])\nprint(df.dtypes)',
        exercise: '转换日期类型，提取年月，清理金额字段。'
      },
      {
        id: '2-4',
        title: '数据合并与重塑',
        learningObjectives: ['合并多个DataFrame', '使用join操作', '透视数据', '重塑数据结构'],
        prerequisites: ['pandas基础', '数据类型转换'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习数据合并与重塑的方法。学完本章后，你将能够合并多个DataFrame、使用不同的join操作、透视数据、重塑数据结构。'
          },
          {
            title: '知识点精讲',
            content: '数据合并：使用concat进行纵向合并，使用merge进行横向连接。数据透视：使用pivot_table创建透视表。数据重塑：使用melt进行宽表转长表，使用pivot进行长表转宽表。',
            tips: ['小提示：concat用于纵向合并，merge用于横向连接', '小提示：merge的how参数决定连接方式', '小提示：pivot_table的aggfunc参数指定聚合方式'],
            code: 'import pandas as pd\n\nsales = pd.read_csv(\'/data/sales.csv\')\nproducts = pd.read_csv(\'/data/products.csv\')\nmerged = pd.merge(sales, products, on=\'product_id\')\nprint(merged.shape)',
            codeExplanation: ['merge进行表连接', 'on参数指定连接键', 'shape查看合并后的数据形状']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司有三个数据表：sales.csv、products.csv、customers.csv。分析目标：整合这些数据，分析各地区、各类别的销售情况。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取数据。步骤2：合并数据，先合并销售和产品，再合并客户信息。步骤3：创建透视表。步骤4：保存结果。',
            tips: ['小提示：分步合并更容易排查错误', '小提示：使用left连接可以保留所有销售记录', '小提示：多个聚合函数会产生多级列索引']
          },
          {
            title: '技能总结',
            content: '1. 掌握concat和merge的使用。2. 理解不同连接方式的区别。3. 学会创建数据透视表。4. 能够进行数据重塑。5. 理解多表关联分析的重要性。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '想要保留左表中的所有行，应该使用哪种连接方式？',
            options: ['inner', 'left', 'right', 'outer'],
            answer: 'left',
            explanation: 'left连接保留左表的所有行，匹配右表中的数据。'
          },
          {
            type: 'judge',
            question: 'pd.concat()只能纵向合并数据。',
            answer: '错误',
            explanation: 'pd.concat()可以通过axis参数控制横向或纵向合并。'
          },
          {
            type: 'code',
            question: '编写代码合并销售表、产品表、客户表，创建透视表分析各地区销售情况。',
            answer: 'import pandas as pd\nsales = pd.read_csv(\'sales.csv\')\nproducts = pd.read_csv(\'products.csv\')\ncustomers = pd.read_csv(\'customers.csv\')\nmerged = pd.merge(sales, products, on=\'product_id\')\nfinal = pd.merge(merged, customers, on=\'customer_id\')\npivot = final.pivot_table(index=\'region\', values=\'amount\', aggfunc=\'sum\')',
            explanation: '依次合并三个表，然后创建透视表按地区汇总销售额。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\nsales = pd.read_csv(\'/data/sales.csv\')\nproducts = pd.read_csv(\'/data/products.csv\')\nmerged = pd.merge(sales, products, on=\'product_id\')\nprint(merged.shape)',
        exercise: '合并销售表、产品表、客户表，创建透视表。'
      }
    ],
    finalProject: {
      title: '多数据源整合与清洗项目',
      description: '综合运用本章所学技能，完成多数据源的整合和清洗工作。',
      requirements: ['读取多种格式数据', '数据清洗处理', '多表合并', '生成清洗后的数据'],
      dataDescription: '提供sales.csv、products.csv、customers.csv三个文件，需要整合清洗。',
      steps: ['步骤1：读取三个数据源', '步骤2：检查并处理缺失值', '步骤3：删除重复数据', '步骤4：统一数据格式', '步骤5：合并三个数据表', '步骤6：创建分析透视表', '步骤7：保存清洗后的数据集'],
      referenceAnswer: '最终输出应包含清洗后的完整数据集和分析透视表。'
    }
  },
  {
    id: '3',
    title: '销售数据统计与指标分析实战',
    description: '掌握销售数据分析的核心指标和统计方法，学会用数据驱动销售决策',
    skills: ['销售指标', '统计分析', '趋势分析', '同比环比'],
    scenario: '企业销售数据分析场景',
    difficulty: '进阶',
    hasPython: true,
    chapters: [
      {
        id: '3-1',
        title: '销售核心指标体系',
        learningObjectives: ['理解核心销售指标', '计算销售额和销量', '分析客单价', '评估转化率'],
        prerequisites: ['Excel基础', '基础统计知识'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习销售数据分析的核心指标体系。学完本章后，你将能够理解并计算销售额、销量、客单价、转化率等关键指标。'
          },
          {
            title: '知识点精讲',
            content: '核心销售指标包括：销售额（总收入）、销售量（销售数量）、客单价（平均每个订单的金额）、转化率（访客到购买的比例）、复购率（重复购买用户比例）。公式：客单价=销售额/订单数，转化率=订单数/访客数，复购率=复购用户数/总用户数。',
            tips: ['小提示：客单价反映消费者的购买能力和购买意愿', '小提示：转化率是衡量营销效果的关键指标', '小提示：复购率反映客户忠诚度'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\ntotal_sales = df[\'amount\'].sum()\ntotal_orders = df[\'order_id\'].nunique()\navg_order_value = total_sales / total_orders\nprint(f"销售额: {total_sales}, 订单数: {total_orders}, 客单价: {avg_order_value:.2f}")',
            codeExplanation: ['计算总销售额', '计算唯一订单数', '计算客单价', '打印结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商平台需要分析月度销售数据。问题：需要了解整体销售表现、客户购买能力、营销活动效果。分析目标：计算核心销售指标，评估业务健康度。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取销售数据。步骤2：计算总销售额。步骤3：计算订单数量。步骤4：计算客单价。步骤5：分析转化率。步骤6：生成指标报告。',
            tips: ['小提示：使用nunique()计算唯一值数量', '小提示：按时间分组分析趋势', '小提示：保存分析结果便于后续对比']
          },
          {
            title: '技能总结',
            content: '1. 掌握核心销售指标的定义和计算方法。2. 学会使用pandas计算销售指标。3. 理解各指标之间的关系。4. 能够生成销售指标报告。5. 了解指标分析的业务意义。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '客单价的计算公式是？',
            options: ['销售额/访客数', '销售额/订单数', '订单数/访客数', '销售额/销量'],
            answer: '销售额/订单数',
            explanation: '客单价=销售额/订单数，表示平均每个订单的金额。'
          },
          {
            type: 'judge',
            question: '转化率越高说明营销效果越好。',
            answer: '正确',
            explanation: '转化率反映访客到购买的转化比例，是衡量营销效果的核心指标。'
          },
          {
            type: 'code',
            question: '编写代码计算总销售额、订单数、客单价和转化率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'sales.csv\')\nsales = df[\'amount\'].sum()\norders = df[\'order_id\'].nunique()\nvisitors = df[\'visitor_id\'].nunique()\navg_order = sales / orders\nconversion = orders / visitors',
            explanation: '依次计算销售额、订单数、访客数，然后计算客单价和转化率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\ntotal_sales = df[\'amount\'].sum()\ntotal_orders = df[\'order_id\'].nunique()\navg_order_value = total_sales / total_orders\nprint(f"销售额: {total_sales}, 订单数: {total_orders}, 客单价: {avg_order_value:.2f}")',
        exercise: '计算销售核心指标，生成指标报告。'
      },
      {
        id: '3-2',
        title: '时间序列与趋势分析',
        learningObjectives: ['分析销售趋势', '计算同比环比', '识别季节性规律', '预测未来趋势'],
        prerequisites: ['销售指标基础', 'pandas基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习时间序列分析方法。学完本章后，你将能够分析销售趋势、计算同比环比增长率、识别季节性规律。'
          },
          {
            title: '知识点精讲',
            content: '时间序列分析：按时间顺序排列的数据称为时间序列。同比分析：与去年同期对比。环比分析：与上一个周期对比。季节性分析：识别周期性波动规律。常用方法：移动平均、趋势线、季节性分解。',
            tips: ['小提示：同比消除季节性影响，环比反映近期变化', '小提示：使用resample进行时间分组', '小提示：移动平均可以平滑短期波动'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\nmonthly = df.resample(\'M\')[\'amount\'].sum()\nmonthly_pct = monthly.pct_change() * 100\nprint(monthly_pct.round(2))',
            codeExplanation: ['转换日期类型', '设置日期索引', '按月分组求和', '计算环比增长率']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某零售公司需要分析年度销售趋势。问题：销售存在明显的季节性波动，需要区分季节性影响和真实增长。分析目标：计算同比环比，识别增长趋势。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取数据并转换日期类型。步骤2：按时间分组计算销售数据。步骤3：计算同比增长率。步骤4：计算环比增长率。步骤5：分析趋势和季节性。',
            tips: ['小提示：使用shift()计算同比', '小提示：用折线图可视化趋势', '小提示：注意跨年数据的处理']
          },
          {
            title: '技能总结',
            content: '1. 掌握时间序列数据的处理方法。2. 学会计算同比和环比增长率。3. 能够识别季节性规律。4. 理解趋势分析的业务价值。5. 学会使用可视化展示趋势。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '同比分析是指？',
            options: ['与上一个月对比', '与去年同期对比', '与上一季度对比', '与历史最高对比'],
            answer: '与去年同期对比',
            explanation: '同比是指与去年同一时期对比，可以消除季节性影响。'
          },
          {
            type: 'judge',
            question: '环比增长率=本期/上期-1。',
            answer: '正确',
            explanation: '环比增长率=(本期值-上期值)/上期值=本期/上期-1。'
          },
          {
            type: 'code',
            question: '编写代码计算月度销售数据的同比和环比增长率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\nmonthly = df.resample(\'M\')[\'amount\'].sum()\nmonthly_yoy = monthly.pct_change(periods=12) * 100\nmonthly_mom = monthly.pct_change() * 100',
            explanation: '按月分组后，pct_change(12)计算同比，pct_change()计算环比。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\nmonthly = df.resample(\'M\')[\'amount\'].sum()\nmonthly_pct = monthly.pct_change() * 100\nprint(monthly_pct.round(2))',
        exercise: '计算月度销售同比和环比增长率，分析趋势。'
      },
      {
        id: '3-3',
        title: '多维销售分析',
        learningObjectives: ['按产品维度分析', '按区域维度分析', '按客户维度分析', '交叉维度分析'],
        prerequisites: ['销售指标', '透视表基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习多维度销售分析方法。学完本章后，你将能够从产品、区域、客户等多个维度分析销售数据。'
          },
          {
            title: '知识点精讲',
            content: '多维分析：从多个角度分析数据，发现不同维度的差异和规律。产品维度：分析不同产品的销售表现。区域维度：分析不同地区的销售情况。客户维度：分析不同客户群体的行为。交叉分析：多个维度组合分析。',
            tips: ['小提示：使用groupby进行分组分析', '小提示：透视表适合交叉分析', '小提示：注意维度的层级关系'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\n# 按产品类别分组\ncategory_sales = df.groupby(\'category\')[\'amount\'].sum().sort_values(ascending=False)\n# 按区域分组\nregion_sales = df.groupby(\'region\')[\'amount\'].sum()\nprint(category_sales)',
            codeExplanation: ['按产品类别分组求和', '按区域分组求和', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要全面了解销售情况。问题：需要知道哪些产品卖得好、哪些区域表现不佳、哪些客户贡献最大。分析目标：从多维度分析销售数据，发现业务机会。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取销售数据。步骤2：按产品类别分析销售排名。步骤3：按区域分析销售分布。步骤4：按客户级别分析贡献度。步骤5：创建交叉分析报表。',
            tips: ['小提示：使用sort_values排序', '小提示：计算占比分析贡献度', '小提示：用可视化展示分布']
          },
          {
            title: '技能总结',
            content: '1. 掌握多维度分析方法。2. 学会使用groupby进行分组。3. 能够创建交叉分析报表。4. 理解各维度之间的关系。5. 学会从多维度发现业务洞察。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '在pandas中，用于分组分析的方法是？',
            options: ['filter()', 'groupby()', 'sort()', 'pivot()'],
            answer: 'groupby()',
            explanation: 'groupby()是pandas中用于分组分析的核心方法。'
          },
          {
            type: 'judge',
            question: '交叉分析只能在两个维度之间进行。',
            answer: '错误',
            explanation: '交叉分析可以在多个维度之间进行，创建多维透视表。'
          },
          {
            type: 'code',
            question: '编写代码按产品类别和区域创建交叉销售分析表。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'sales.csv\')\npivot = df.pivot_table(index=\'category\', columns=\'region\', values=\'amount\', aggfunc=\'sum\')\nprint(pivot.fillna(0))',
            explanation: '使用pivot_table创建交叉分析表，按产品类别和区域维度。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\ncategory_sales = df.groupby(\'category\')[\'amount\'].sum().sort_values(ascending=False)\nprint(category_sales)',
        exercise: '按产品、区域、客户维度分析销售数据，创建多维报表。'
      },
      {
        id: '3-4',
        title: '销售预测与决策支持',
        learningObjectives: ['使用简单预测方法', '分析销售漏斗', '评估促销效果', '生成决策建议'],
        prerequisites: ['趋势分析', '多维分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习销售预测和决策支持方法。学完本章后，你将能够进行简单预测、分析销售漏斗、评估促销效果。'
          },
          {
            title: '知识点精讲',
            content: '销售预测：基于历史数据预测未来销售。常用方法包括移动平均、指数平滑、回归分析。销售漏斗分析：追踪从线索到成交的转化过程。促销效果评估：对比促销前后的销售变化。决策支持：基于数据提供业务建议。',
            tips: ['小提示：简单预测可以使用rolling移动平均', '小提示：漏斗分析需要追踪每个阶段的转化率', '小提示：促销效果需要设置对照组'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\n# 移动平均预测\nrolling_avg = df[\'amount\'].rolling(window=7).mean()\nprint(rolling_avg.tail())',
            codeExplanation: ['转换日期并设置索引', '计算7天移动平均', '输出最后几行']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司计划开展促销活动。问题：需要预测活动效果、评估活动ROI、分析客户转化漏斗。分析目标：提供数据支持决策。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：分析历史销售数据。步骤2：进行销售预测。步骤3：分析销售漏斗。步骤4：评估促销效果。步骤5：生成决策建议。',
            tips: ['小提示：预测前需要清理异常值', '小提示：漏斗分析需要完整的转化数据', '小提示：ROI=增量收益/活动成本']
          },
          {
            title: '技能总结',
            content: '1. 掌握简单预测方法。2. 学会分析销售漏斗。3. 能够评估促销效果。4. 理解ROI计算方法。5. 学会基于数据提供决策建议。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '评估促销效果最关键的指标是？',
            options: ['销售额', '订单数', 'ROI', '转化率'],
            answer: 'ROI',
            explanation: 'ROI（投资回报率）=增量收益/活动成本，是评估促销效果的核心指标。'
          },
          {
            type: 'judge',
            question: '移动平均预测越平滑越好。',
            answer: '错误',
            explanation: '移动平均窗口越大越平滑，但对近期变化反应越迟钝，需要平衡。'
          },
          {
            type: 'code',
            question: '编写代码计算7天移动平均预测值。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\ndf[\'forecast\'] = df[\'amount\'].rolling(window=7).mean()\nprint(df[[\'amount\', \'forecast\']].tail(10))',
            explanation: '计算7天移动平均作为预测值。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\nrolling_avg = df[\'amount\'].rolling(window=7).mean()\nprint(rolling_avg.tail())',
        exercise: '使用移动平均进行销售预测，分析销售漏斗。'
      }
    ],
    finalProject: {
      title: '销售数据分析与预测报告',
      description: '综合运用本章所学技能，完成销售数据分析报告和预测。',
      requirements: ['计算核心销售指标', '分析销售趋势', '多维销售分析', '销售预测'],
      dataDescription: '提供包含一年销售数据的CSV文件，包含日期、产品类别、区域、销售额、订单数等字段。',
      steps: ['步骤1：读取并清洗销售数据', '步骤2：计算核心销售指标', '步骤3：分析同比环比趋势', '步骤4：多维销售分析', '步骤5：进行销售预测', '步骤6：生成分析报告'],
      referenceAnswer: '最终报告应包含销售概览、趋势分析、多维分析、预测结果和决策建议。'
    }
  },
  {
    id: '4',
    title: '用户运营数据分析实战',
    description: '学习用户行为分析方法，掌握用户增长和留存分析技能',
    skills: ['用户画像', '留存分析', '活跃分析', '用户分群'],
    scenario: '互联网产品用户运营场景',
    difficulty: '进阶',
    hasPython: true,
    chapters: [
      {
        id: '4-1',
        title: '用户基础指标分析',
        learningObjectives: ['计算用户规模指标', '分析用户活跃度', '理解用户留存', '评估用户质量'],
        prerequisites: ['Excel基础', '统计基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习用户分析的基础指标。学完本章后，你将能够计算用户规模、活跃度、留存率等核心指标。'
          },
          {
            title: '知识点精讲',
            content: '用户指标体系：用户规模（新增用户、活跃用户、留存用户）、用户活跃度（日活DAU、周活WAU、月活MAU）、用户留存（次日留存、7日留存、30日留存）、用户质量（使用时长、访问深度、转化率）。留存率=留存用户数/同期新增用户数×100%。',
            tips: ['小提示：DAU/MAU比值反映用户粘性', '小提示：留存曲线越平缓说明产品粘性越好', '小提示：用户质量比用户数量更重要'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_activity.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndau = df.groupby(\'date\')[\'user_id\'].nunique()\nprint(f"日均DAU: {dau.mean():.0f}")',
            codeExplanation: ['转换日期', '按日期分组计算去重用户数', '计算日均DAU']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某APP需要评估用户运营效果。问题：需要了解用户增长情况、用户活跃度变化、用户留存表现。分析目标：全面评估用户运营健康度。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取用户行为数据。步骤2：计算DAU、WAU、MAU。步骤3：计算用户留存率。步骤4：分析用户质量指标。步骤5：生成用户分析报告。',
            tips: ['小提示：使用nunique()计算去重用户', '小提示：留存计算需要用户首次访问日期', '小提示：按周或月汇总分析趋势']
          },
          {
            title: '技能总结',
            content: '1. 掌握用户核心指标的定义和计算。2. 学会分析用户活跃度。3. 能够计算用户留存率。4. 理解用户质量评估方法。5. 学会生成用户分析报告。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '次日留存率的计算公式是？',
            options: ['次日活跃用户/当日新增用户', '次日活跃用户/总用户', '次日活跃用户/次日新增用户', '次日活跃用户/当日活跃用户'],
            answer: '次日活跃用户/当日新增用户',
            explanation: '次日留存率=次日仍活跃的用户数/当日新增用户数×100%。'
          },
          {
            type: 'judge',
            question: 'DAU/MAU比值越高说明用户粘性越好。',
            answer: '正确',
            explanation: 'DAU/MAU比值反映用户访问频率，比值越高说明用户粘性越好。'
          },
          {
            type: 'code',
            question: '编写代码计算DAU和7日留存率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'user_activity.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndau = df.groupby(\'date\')[\'user_id\'].nunique()\n# 简化的留存计算\nfirst_day_users = df[df[\'date\'] == df[\'date\'].min()][\'user_id\'].unique()\nseventh_day_users = df[df[\'date\'] == df[\'date\'].min() + pd.Timedelta(days=6)][\'user_id\'].unique()\nretention = len(set(first_day_users) & set(seventh_day_users)) / len(first_day_users)',
            explanation: '计算DAU和简化的7日留存率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_activity.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndau = df.groupby(\'date\')[\'user_id\'].nunique()\nprint(f"日均DAU: {dau.mean():.0f}")',
        exercise: '计算DAU、WAU、MAU和留存率指标。'
      },
      {
        id: '4-2',
        title: '用户行为路径分析',
        learningObjectives: ['追踪用户行为路径', '分析转化漏斗', '识别流失节点', '优化用户体验'],
        prerequisites: ['用户指标基础', 'pandas基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习用户行为路径分析方法。学完本章后，你将能够追踪用户行为、分析转化漏斗、识别流失节点。'
          },
          {
            title: '知识点精讲',
            content: '用户行为路径：用户在产品中的访问轨迹。转化漏斗：从一个环节到下一个环节的转化过程。常见漏斗：注册转化、购买转化、内容消费转化。流失分析：识别用户在哪个环节流失。优化建议：针对流失节点提出改进方案。',
            tips: ['小提示：使用序列分析追踪用户行为路径', '小提示：漏斗分析需要定义清晰的转化环节', '小提示：流失率高的环节需要重点优化'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_events.csv\')\ndf[\'time\'] = pd.to_datetime(df[\'time\'])\n# 按用户分组排序事件\ndf_sorted = df.sort_values([\'user_id\', \'time\'])\n# 查看用户行为序列\nuser_paths = df_sorted.groupby(\'user_id\')[\'event\'].apply(list)\nprint(user_paths.head())',
            codeExplanation: ['转换时间', '按用户和时间排序', '分组获取行为序列']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商APP发现转化率下降。问题：需要了解用户从进入到购买的完整路径，找出哪个环节流失最严重。分析目标：识别关键流失节点，提出优化建议。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取用户行为数据。步骤2：构建用户行为序列。步骤3：定义转化漏斗环节。步骤4：计算各环节转化率。步骤5：识别流失节点并提出优化建议。',
            tips: ['小提示：定义漏斗环节要符合业务逻辑', '小提示：计算转化率时要注意分母', '小提示：对比不同渠道的漏斗表现']
          },
          {
            title: '技能总结',
            content: '1. 掌握用户行为路径追踪方法。2. 学会分析转化漏斗。3. 能够识别流失节点。4. 理解漏斗优化策略。5. 学会提出数据驱动的优化建议。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '转化漏斗分析的核心是？',
            options: ['分析用户数量', '分析用户路径', '分析各环节转化率', '分析用户时长'],
            answer: '分析各环节转化率',
            explanation: '转化漏斗分析的核心是计算每个环节到下一个环节的转化率，找出瓶颈。'
          },
          {
            type: 'judge',
            question: '漏斗分析只需要关注最终转化率。',
            answer: '错误',
            explanation: '漏斗分析需要关注每个环节的转化率，找出具体的流失节点。'
          },
          {
            type: 'code',
            question: '编写代码分析注册到购买的转化漏斗。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'user_events.csv\')\n# 计算各环节用户数\nregister_users = df[df[\'event\'] == \'register\'][\'user_id\'].nunique()\nbrowse_users = df[df[\'event\'] == \'browse\'][\'user_id\'].nunique()\nadd_cart_users = df[df[\'event\'] == \'add_cart\'][\'user_id\'].nunique()\npurchase_users = df[df[\'event\'] == \'purchase\'][\'user_id\'].nunique()\nprint(f"注册→浏览: {browse_users/register_users:.2%}")',
            explanation: '计算注册到购买各环节的转化率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_events.csv\')\ndf[\'time\'] = pd.to_datetime(df[\'time\'])\ndf_sorted = df.sort_values([\'user_id\', \'time\'])\nuser_paths = df_sorted.groupby(\'user_id\')[\'event\'].apply(list)\nprint(user_paths.head())',
        exercise: '分析用户行为路径，构建转化漏斗。'
      },
      {
        id: '4-3',
        title: '用户分群与画像分析',
        learningObjectives: ['创建用户画像', '使用RFM模型', '用户聚类分析', '个性化运营策略'],
        prerequisites: ['用户指标', '行为分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习用户分群和画像分析方法。学完本章后，你将能够创建用户画像、使用RFM模型进行用户分层。'
          },
          {
            title: '知识点精讲',
            content: '用户画像：基于用户属性和行为特征构建用户标签体系。RFM模型：基于最近一次消费(Recency)、消费频率(Frequency)、消费金额(Monetary)进行用户分层。用户聚类：使用算法对用户进行自动分组。个性化运营：根据用户特征制定差异化策略。',
            tips: ['小提示：RFM每个维度分3-5档即可', '小提示：用户标签需要定期更新', '小提示：聚类前需要标准化数据'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\n# 计算RFM值\nrecency = (df[\'date\'].max() - df.groupby(\'user_id\')[\'date\'].max()).dt.days\nfrequency = df.groupby(\'user_id\')[\'order_id\'].nunique()\nmonetary = df.groupby(\'user_id\')[\'amount\'].sum()\nrfm = pd.DataFrame({\'R\': recency, \'F\': frequency, \'M\': monetary})\nprint(rfm.describe())',
            codeExplanation: ['计算最近消费天数', '计算消费频率', '计算消费金额', '合并为RFM数据框']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商平台需要精细化运营。问题：用户规模庞大，需要差异化运营策略。分析目标：使用RFM模型对用户进行分层，制定个性化运营方案。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取用户消费数据。步骤2：计算RFM三个维度的值。步骤3：对RFM进行分档评分。步骤4：根据评分进行用户分层。步骤5：针对不同层级用户制定运营策略。',
            tips: ['小提示：R越小越好，F和M越大越好', '小提示：分档可以使用分位数或固定阈值', '小提示：不同行业RFM权重不同']
          },
          {
            title: '技能总结',
            content: '1. 掌握用户画像构建方法。2. 学会使用RFM模型。3. 能够进行用户聚类分析。4. 理解个性化运营策略。5. 学会基于用户分层制定运营方案。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: 'RFM模型中的R代表什么？',
            options: ['消费频率', '最近消费时间', '消费金额', '用户等级'],
            answer: '最近消费时间',
            explanation: 'R代表Recency，即最近一次消费的时间间隔。'
          },
          {
            type: 'judge',
            question: 'RFM模型中，R值越大说明用户越活跃。',
            answer: '错误',
            explanation: 'R值是最近消费的天数，R值越小说明用户越近消费，越活跃。'
          },
          {
            type: 'code',
            question: '编写代码计算用户RFM值并进行分档。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'user_sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\nrecency = (df[\'date\'].max() - df.groupby(\'user_id\')[\'date\'].max()).dt.days\nfrequency = df.groupby(\'user_id\')[\'order_id\'].nunique()\nmonetary = df.groupby(\'user_id\')[\'amount\'].sum()\nrfm = pd.DataFrame({\'R\': recency, \'F\': frequency, \'M\': monetary})\nrfm[\'R_score\'] = pd.qcut(rfm[\'R\'], 5, labels=[5,4,3,2,1])',
            explanation: '计算RFM值，使用分位数对R进行分档评分。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_sales.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\nrecency = (df[\'date\'].max() - df.groupby(\'user_id\')[\'date\'].max()).dt.days\nfrequency = df.groupby(\'user_id\')[\'order_id\'].nunique()\nmonetary = df.groupby(\'user_id\')[\'amount\'].sum()\nrfm = pd.DataFrame({\'R\': recency, \'F\': frequency, \'M\': monetary})\nprint(rfm.describe())',
        exercise: '使用RFM模型对用户进行分层分析。'
      },
      {
        id: '4-4',
        title: '用户增长分析与策略',
        learningObjectives: ['分析用户增长渠道', '评估渠道质量', '优化获客成本', '制定增长策略'],
        prerequisites: ['用户指标', 'RFM分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习用户增长分析方法。学完本章后，你将能够分析不同渠道的用户增长、评估渠道质量、优化获客成本。'
          },
          {
            title: '知识点精讲',
            content: '渠道分析：分析不同渠道带来的用户数量和质量。关键指标：新增用户数、激活率、留存率、转化率、LTV（用户生命周期价值）、CAC（客户获取成本）。渠道质量评估：对比不同渠道的ROI。增长策略：优化高价值渠道、淘汰低效渠道、探索新渠道。',
            tips: ['小提示：LTV/CAC比值大于3说明渠道健康', '小提示：关注渠道用户的长期价值', '小提示：定期评估渠道效果'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_channels.csv\')\n# 按渠道统计新增用户\nchannel_new_users = df.groupby(\'channel\')[\'user_id\'].nunique()\n# 计算渠道留存率\nchannel_retention = df.groupby(\'channel\').apply(lambda x: len(x[x[\'days_since_register\'] >= 7][\'user_id\'].unique()) / len(x[\'user_id\'].unique()) * 100)\nprint(channel_new_users)\nprint(channel_retention.round(2))',
            codeExplanation: ['按渠道统计新增用户', '计算7日留存率', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某APP在多个渠道投放获客。问题：需要评估各渠道效果，优化投放策略。分析目标：找出高价值渠道，优化获客成本。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取渠道数据。步骤2：统计各渠道新增用户。步骤3：分析渠道留存率。步骤4：计算渠道ROI。步骤5：制定优化策略。',
            tips: ['小提示：区分付费渠道和免费渠道', '小提示：追踪用户的全生命周期价值', '小提示：A/B测试优化渠道效果']
          },
          {
            title: '技能总结',
            content: '1. 掌握渠道分析方法。2. 学会评估渠道质量。3. 能够计算LTV和CAC。4. 理解ROI计算方法。5. 学会制定增长策略。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: 'LTV/CAC的健康比值是？',
            options: ['大于1', '大于2', '大于3', '大于5'],
            answer: '大于3',
            explanation: 'LTV/CAC比值大于3说明每个用户的生命周期价值是获取成本的3倍以上，是健康的商业模式。'
          },
          {
            type: 'judge',
            question: '新增用户数越多的渠道质量越高。',
            answer: '错误',
            explanation: '渠道质量需要综合评估，包括留存率、转化率、LTV等，不能只看新增用户数。'
          },
          {
            type: 'code',
            question: '编写代码计算各渠道的新增用户和留存率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'user_channels.csv\')\nchannel_new = df.groupby(\'channel\')[\'user_id\'].nunique()\nchannel_retention = df.groupby(\'channel\').apply(lambda x: len(x[x[\'days\'] >= 7][\'user_id\'].unique()) / len(x[\'user_id\'].unique()))',
            explanation: '按渠道分组计算新增用户和7日留存率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_channels.csv\')\nchannel_new_users = df.groupby(\'channel\')[\'user_id\'].nunique()\nprint(channel_new_users)',
        exercise: '分析各渠道用户增长和质量，评估渠道ROI。'
      }
    ],
    finalProject: {
      title: '用户运营数据分析报告',
      description: '综合运用本章所学技能，完成用户运营数据分析报告。',
      requirements: ['分析用户指标', '分析转化漏斗', 'RFM用户分层', '渠道效果评估'],
      dataDescription: '提供包含用户行为、消费记录、渠道来源的数据文件。',
      steps: ['步骤1：计算用户核心指标', '步骤2：分析用户行为路径', '步骤3：使用RFM模型分层', '步骤4：评估渠道效果', '步骤5：生成运营策略建议'],
      referenceAnswer: '最终报告应包含用户概览、行为分析、用户分层、渠道评估和优化建议。'
    }
  },
  {
    id: '5',
    title: '营收与成本利润数据分析实战',
    description: '掌握企业营收、成本和利润分析方法，学会用数据驱动经营决策',
    skills: ['营收分析', '成本控制', '利润分析', '财务指标'],
    scenario: '企业财务管理与经营决策场景',
    difficulty: '进阶',
    hasPython: true,
    chapters: [
      {
        id: '5-1',
        title: '营收数据分析',
        learningObjectives: ['分析营收构成', '计算营收增长率', '评估收入质量', '预测营收趋势'],
        prerequisites: ['Excel基础', '统计基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习营收数据分析方法。学完本章后，你将能够分析营收构成、计算增长率、评估收入质量。'
          },
          {
            title: '知识点精讲',
            content: '营收构成分析：分析不同业务线、产品、区域的收入贡献。营收增长率：同比增长率、环比增长率。收入质量：分析收入的可持续性和稳定性。营收预测：基于历史数据预测未来营收。',
            tips: ['小提示：营收增长率需要对比行业平均水平', '小提示：关注核心业务收入占比', '小提示：季节性行业需要做季节调整'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/revenue.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\n# 计算月度营收\nmonthly_revenue = df.resample(\'M\')[\'revenue\'].sum()\n# 计算同比增长率\nyoy_growth = monthly_revenue.pct_change(periods=12) * 100\nprint(yoy_growth.round(2))',
            codeExplanation: ['转换日期并设置索引', '按月分组计算营收', '计算同比增长率']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要评估年度营收表现。问题：需要了解营收构成、增长趋势、收入质量。分析目标：全面评估营收状况，为经营决策提供支持。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取营收数据。步骤2：分析营收构成。步骤3：计算增长率。步骤4：评估收入质量。步骤5：生成分析报告。',
            tips: ['小提示：按业务线分组分析', '小提示：关注大客户收入占比', '小提示：分析应收账款周转情况']
          },
          {
            title: '技能总结',
            content: '1. 掌握营收构成分析方法。2. 学会计算营收增长率。3. 能够评估收入质量。4. 理解营收预测方法。5. 学会生成营收分析报告。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '同比增长率的计算公式是？',
            options: ['本期/上期-1', '本期/去年同期-1', '本期/上期×100%', '本期/去年同期×100%'],
            answer: '本期/去年同期-1',
            explanation: '同比增长率=(本期值-去年同期值)/去年同期值=本期/去年同期-1。'
          },
          {
            type: 'judge',
            question: '营收增长率越高越好。',
            answer: '错误',
            explanation: '营收增长需要结合利润和现金流，单纯增长不一定是好事。'
          },
          {
            type: 'code',
            question: '编写代码计算月度营收和同比增长率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'revenue.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\nmonthly = df.resample(\'M\')[\'revenue\'].sum()\nyoy = monthly.pct_change(12) * 100',
            explanation: '按月分组计算营收，然后计算同比增长率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/revenue.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\ndf.set_index(\'date\', inplace=True)\nmonthly_revenue = df.resample(\'M\')[\'revenue\'].sum()\nyoy_growth = monthly_revenue.pct_change(periods=12) * 100\nprint(yoy_growth.round(2))',
        exercise: '分析营收构成，计算增长率，评估收入质量。'
      },
      {
        id: '5-2',
        title: '成本分析与控制',
        learningObjectives: ['分析成本结构', '计算成本率', '识别成本驱动因素', '制定成本控制策略'],
        prerequisites: ['营收分析', 'Excel基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习成本分析方法。学完本章后，你将能够分析成本结构、计算成本率、识别成本驱动因素。'
          },
          {
            title: '知识点精讲',
            content: '成本结构分析：区分固定成本和变动成本。成本率计算：成本/营收×100%。成本驱动因素：分析影响成本的关键因素。成本控制：制定成本优化策略。常见成本类型：原材料成本、人工成本、运营成本、营销成本。',
            tips: ['小提示：固定成本不随产量变化', '小提示：成本率需要对比行业水平', '小提示：关注成本变动趋势'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/costs.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\n# 计算总成本\ncost_categories = [\'materials\', \'labor\', \'operation\', \'marketing\']\ndf[\'total_cost\'] = df[cost_categories].sum(axis=1)\n# 计算成本率\ndf[\'cost_ratio\'] = df[\'total_cost\'] / df[\'revenue\'] * 100\nprint(df[[\'total_cost\', \'revenue\', \'cost_ratio\']].head())',
            codeExplanation: ['计算总成本', '计算成本率', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司成本持续上升。问题：需要分析成本构成，找出成本上升的原因。分析目标：识别成本驱动因素，制定控制策略。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取成本数据。步骤2：分析成本结构。步骤3：计算成本率。步骤4：识别成本驱动因素。步骤5：制定控制策略。',
            tips: ['小提示：区分直接成本和间接成本', '小提示：分析成本效益比', '小提示：关注异常成本波动']
          },
          {
            title: '技能总结',
            content: '1. 掌握成本结构分析方法。2. 学会计算成本率。3. 能够识别成本驱动因素。4. 理解成本控制策略。5. 学会制定成本优化方案。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '固定成本的特点是？',
            options: ['随产量增加而增加', '不随产量变化', '与营收成正比', '与利润成反比'],
            answer: '不随产量变化',
            explanation: '固定成本在一定范围内不随产量或销量变化，如租金、管理人员工资。'
          },
          {
            type: 'judge',
            question: '成本率=成本/营收×100%。',
            answer: '正确',
            explanation: '成本率表示每单位营收对应的成本，是评估成本效率的重要指标。'
          },
          {
            type: 'code',
            question: '编写代码计算各类成本占比和成本率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'costs.csv\')\ndf[\'total_cost\'] = df[[\'materials\', \'labor\', \'operation\']].sum(axis=1)\ndf[\'cost_ratio\'] = df[\'total_cost\'] / df[\'revenue\'] * 100',
            explanation: '计算总成本和成本率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/costs.csv\')\ndf[\'total_cost\'] = df[[\'materials\', \'labor\', \'operation\', \'marketing\']].sum(axis=1)\ndf[\'cost_ratio\'] = df[\'total_cost\'] / df[\'revenue\'] * 100\nprint(df[[\'total_cost\', \'cost_ratio\']].head())',
        exercise: '分析成本结构，计算成本率，识别成本驱动因素。'
      },
      {
        id: '5-3',
        title: '利润分析与盈利能力评估',
        learningObjectives: ['计算利润指标', '分析利润率', '评估盈利能力', '分析利润构成'],
        prerequisites: ['营收分析', '成本分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习利润分析方法。学完本章后，你将能够计算利润指标、分析利润率、评估盈利能力。'
          },
          {
            title: '知识点精讲',
            content: '利润指标：毛利润、营业利润、净利润。利润率：毛利率、营业利润率、净利率。盈利能力评估：ROE（净资产收益率）、ROA（总资产收益率）。利润构成分析：分析不同业务对利润的贡献。',
            tips: ['小提示：毛利率=毛利润/营收×100%', '小提示：ROE反映股东回报', '小提示：对比行业平均水平'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/financial.csv\')\n# 计算毛利润\ndf[\'gross_profit\'] = df[\'revenue\'] - df[\'cost_of_goods\']\n# 计算毛利率\ndf[\'gross_margin\'] = df[\'gross_profit\'] / df[\'revenue\'] * 100\n# 计算净利率\ndf[\'net_margin\'] = df[\'net_profit\'] / df[\'revenue\'] * 100\nprint(df[[\'gross_margin\', \'net_margin\']].mean().round(2))',
            codeExplanation: ['计算毛利润', '计算毛利率', '计算净利率', '输出平均值']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要评估盈利能力。问题：需要了解利润构成、利润率水平、盈利稳定性。分析目标：全面评估盈利能力，找出改进空间。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取财务数据。步骤2：计算利润指标。步骤3：分析利润率。步骤4：评估盈利能力。步骤5：提出改进建议。',
            tips: ['小提示：关注利润质量', '小提示：分析利润来源构成', '小提示：对比历史数据']
          },
          {
            title: '技能总结',
            content: '1. 掌握利润指标计算方法。2. 学会分析利润率。3. 能够评估盈利能力。4. 理解ROE和ROA。5. 学会提出盈利改进建议。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '毛利率的计算公式是？',
            options: ['净利润/营收×100%', '毛利润/营收×100%', '营业利润/营收×100%', '净利润/总资产×100%'],
            answer: '毛利润/营收×100%',
            explanation: '毛利率=毛利润/营收×100%，反映产品本身的盈利能力。'
          },
          {
            type: 'judge',
            question: 'ROE越高说明企业盈利能力越强。',
            answer: '正确',
            explanation: 'ROE（净资产收益率）反映股东投资的回报率，越高说明盈利能力越强。'
          },
          {
            type: 'code',
            question: '编写代码计算毛利率、营业利润率和净利率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'financial.csv\')\ndf[\'gross_margin\'] = (df[\'revenue\'] - df[\'cogs\']) / df[\'revenue\'] * 100\ndf[\'operating_margin\'] = df[\'operating_profit\'] / df[\'revenue\'] * 100\ndf[\'net_margin\'] = df[\'net_profit\'] / df[\'revenue\'] * 100',
            explanation: '计算三大利润率指标。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/financial.csv\')\ndf[\'gross_profit\'] = df[\'revenue\'] - df[\'cost_of_goods\']\ndf[\'gross_margin\'] = df[\'gross_profit\'] / df[\'revenue\'] * 100\nprint(df[\'gross_margin\'].mean().round(2))',
        exercise: '分析利润构成，计算利润率，评估盈利能力。'
      },
      {
        id: '5-4',
        title: '经营决策支持分析',
        learningObjectives: ['进行本量利分析', '评估投资项目', '分析经营杠杆', '制定经营决策'],
        prerequisites: ['利润分析', '成本分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习经营决策支持分析方法。学完本章后，你将能够进行本量利分析、评估投资项目、制定经营决策。'
          },
          {
            title: '知识点精讲',
            content: '本量利分析：分析成本、销量、利润之间的关系。盈亏平衡点：收入等于成本时的销量。经营杠杆：固定成本对利润的放大效应。投资评估：使用NPV（净现值）和IRR（内部收益率）评估项目。',
            tips: ['小提示：盈亏平衡点=固定成本/(单价-单位变动成本)', '小提示：经营杠杆系数越大风险越高', '小提示：NPV>0说明项目可行'],
            code: 'import pandas as pd\n\n# 本量利分析\nfixed_cost = 100000\nprice = 50\nunit_variable_cost = 30\n\n# 计算盈亏平衡点\nbreak_even = fixed_cost / (price - unit_variable_cost)\nprint(f"盈亏平衡点: {break_even:.0f} 件")\n\n# 计算不同销量下的利润\nfor quantity in [1000, 5000, 10000]:\n    revenue = quantity * price\n    total_cost = fixed_cost + quantity * unit_variable_cost\n    profit = revenue - total_cost\n    print(f"销量 {quantity}: 利润 {profit}")',
            codeExplanation: ['定义成本和价格', '计算盈亏平衡点', '计算不同销量的利润']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司计划投资新生产线。问题：需要评估投资回报、计算盈亏平衡、分析经营风险。分析目标：为投资决策提供数据支持。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集成本和价格数据。步骤2：计算盈亏平衡点。步骤3：分析经营杠杆。步骤4：评估投资项目。步骤5：制定决策建议。',
            tips: ['小提示：敏感性分析评估风险', '小提示：考虑时间价值', '小提示：对比多个方案']
          },
          {
            title: '技能总结',
            content: '1. 掌握本量利分析方法。2. 学会计算盈亏平衡点。3. 能够评估经营杠杆。4. 理解投资评估方法。5. 学会制定数据驱动的经营决策。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '盈亏平衡点的计算公式是？',
            options: ['固定成本/单价', '固定成本/(单价-单位变动成本)', '变动成本/单价', '总成本/单价'],
            answer: '固定成本/(单价-单位变动成本)',
            explanation: '盈亏平衡点=固定成本/(单价-单位变动成本)，即边际贡献覆盖固定成本所需的销量。'
          },
          {
            type: 'judge',
            question: '经营杠杆系数越大越好。',
            answer: '错误',
            explanation: '经营杠杆系数越大，利润对销量变化越敏感，风险也越高。'
          },
          {
            type: 'code',
            question: '编写代码计算盈亏平衡点和不同销量下的利润。',
            answer: 'fixed_cost = 50000\nprice = 20\nunit_var_cost = 12\nbreak_even = fixed_cost / (price - unit_var_cost)\nprint(f"盈亏平衡点: {break_even:.0f}")',
            explanation: '计算盈亏平衡点。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'fixed_cost = 100000\nprice = 50\nunit_variable_cost = 30\nbreak_even = fixed_cost / (price - unit_variable_cost)\nprint(f"盈亏平衡点: {break_even:.0f} 件")',
        exercise: '进行本量利分析，计算盈亏平衡点，评估投资项目。'
      }
    ],
    finalProject: {
      title: '企业财务数据分析报告',
      description: '综合运用本章所学技能，完成企业财务数据分析报告。',
      requirements: ['分析营收状况', '分析成本结构', '评估盈利能力', '提供决策建议'],
      dataDescription: '提供包含营收、成本、利润的财务数据文件。',
      steps: ['步骤1：分析营收构成和增长趋势', '步骤2：分析成本结构和成本率', '步骤3：计算利润指标和利润率', '步骤4：进行本量利分析', '步骤5：生成财务分析报告'],
      referenceAnswer: '最终报告应包含财务概览、营收分析、成本分析、利润分析和决策建议。'
    }
  },
  {
    id: '6',
    title: '商务数据可视化图表实战',
    description: '掌握专业的数据可视化技能，学会用图表讲好数据故事',
    skills: ['数据可视化', '图表设计', 'Matplotlib', '数据叙事'],
    scenario: '企业数据汇报与决策支持场景',
    difficulty: '进阶',
    hasPython: true,
    chapters: [
      {
        id: '6-1',
        title: '数据可视化基础',
        learningObjectives: ['理解可视化原则', '选择合适的图表类型', '设计清晰的图表', '避免常见误区'],
        prerequisites: ['Excel基础', '数据基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习数据可视化的基础知识。学完本章后，你将能够理解可视化原则、选择合适的图表类型、设计清晰的图表。'
          },
          {
            title: '知识点精讲',
            content: '可视化原则：清晰、简洁、准确、美观。图表类型选择：比较数据用柱状图、展示趋势用折线图、显示比例用饼图、展示关系用散点图。设计要点：标题清晰、标签完整、配色协调、去除冗余元素。',
            tips: ['小提示：图表标题要说明核心信息', '小提示：避免3D效果和过度装饰', '小提示：保持坐标轴从0开始'],
            code: 'import matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\'产品\': [\'A\', \'B\', \'C\', \'D\'], \'销售额\': [1200, 1500, 900, 1800]})\nplt.figure(figsize=(8, 5))\nplt.bar(df[\'产品\'], df[\'销售额\'], color=\'#0071e3\')\nplt.title(\'产品销售额对比\')\nplt.xlabel(\'产品\')\nplt.ylabel(\'销售额\')\nplt.grid(axis=\'y\', alpha=0.3)\nplt.show()',
            codeExplanation: ['导入库', '创建数据', '创建柱状图', '设置标题和标签', '显示图表']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要制作季度销售汇报图表。问题：需要将复杂的销售数据转化为清晰易懂的图表。分析目标：创建专业的数据可视化图表用于汇报。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：明确可视化目标。步骤2：选择合适的图表类型。步骤3：设计图表布局。步骤4：添加必要的元素。步骤5：优化配色和样式。',
            tips: ['小提示：考虑受众的数据分析能力', '小提示：重点突出关键数据', '小提示：保持图表简洁']
          },
          {
            title: '技能总结',
            content: '1. 掌握数据可视化原则。2. 学会选择合适的图表类型。3. 能够设计清晰的图表。4. 理解设计要点。5. 学会避免常见误区。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '展示时间趋势数据最合适的图表类型是？',
            options: ['柱状图', '折线图', '饼图', '散点图'],
            answer: '折线图',
            explanation: '折线图适合展示数据随时间的变化趋势。'
          },
          {
            type: 'judge',
            question: '图表中应该尽量使用多种颜色增加视觉吸引力。',
            answer: '错误',
            explanation: '过多颜色会分散注意力，应使用有限的配色方案。'
          },
          {
            type: 'code',
            question: '编写代码创建柱状图展示产品销售额。',
            answer: 'import matplotlib.pyplot as plt\nimport pandas as pd\ndf = pd.DataFrame({\'产品\': [\'A\', \'B\', \'C\'], \'销售额\': [1000, 1500, 800]})\nplt.bar(df[\'产品\'], df[\'销售额\'])\nplt.title(\'产品销售对比\')\nplt.show()',
            explanation: '创建简单的柱状图展示产品销售额。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\'产品\': [\'A\', \'B\', \'C\', \'D\'], \'销售额\': [1200, 1500, 900, 1800]})\nplt.figure(figsize=(8, 5))\nplt.bar(df[\'产品\'], df[\'销售额\'], color=\'#0071e3\')\nplt.title(\'产品销售额对比\')\nplt.xlabel(\'产品\')\nplt.ylabel(\'销售额\')\nplt.show()',
        exercise: '创建柱状图展示产品销售额对比。'
      },
      {
        id: '6-2',
        title: 'Matplotlib图表进阶',
        learningObjectives: ['创建多种图表类型', '自定义图表样式', '添加注释和标注', '导出高质量图表'],
        prerequisites: ['可视化基础', 'Python基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习Matplotlib的进阶用法。学完本章后，你将能够创建多种图表类型、自定义样式、添加注释。'
          },
          {
            title: '知识点精讲',
            content: 'Matplotlib是Python中最常用的可视化库。支持多种图表类型：折线图、柱状图、饼图、散点图、直方图等。自定义样式：颜色、字体、线条样式。添加注释：文本标注、箭头、图例。导出图表：支持PNG、JPG、PDF等格式。',
            tips: ['小提示：使用rcParams设置全局样式', '小提示：plt.savefig()导出高质量图表', '小提示：使用annotate添加注释'],
            code: 'import matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\'月份\': [1, 2, 3, 4, 5, 6], \'销售额\': [100, 120, 90, 150, 180, 200]})\nplt.figure(figsize=(10, 6))\nplt.plot(df[\'月份\'], df[\'销售额\'], marker=\'o\', linestyle=\'-\', color=\'#0071e3\', linewidth=2)\nplt.title(\'月度销售趋势\', fontsize=14)\nplt.xlabel(\'月份\', fontsize=12)\nplt.ylabel(\'销售额\', fontsize=12)\nplt.annotate(\'销售高峰\', xy=(6, 200), xytext=(5, 180), arrowprops=dict(arrowstyle=\'->\'))\nplt.grid(alpha=0.3)\nplt.show()',
            codeExplanation: ['创建折线图', '添加标记点', '设置标题和标签', '添加注释', '显示图表']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要制作详细的销售分析报告。问题：需要创建多种类型的图表，添加专业的注释和标注。分析目标：生成高质量的可视化图表。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：导入Matplotlib库。步骤2：准备数据。步骤3：创建图表对象。步骤4：自定义样式。步骤5：添加注释和标注。步骤6：导出图表。',
            tips: ['小提示：使用figsize调整图表大小', '小提示：选择合适的颜色方案', '小提示：注释要简洁明了']
          },
          {
            title: '技能总结',
            content: '1. 掌握Matplotlib的基本用法。2. 学会创建多种图表类型。3. 能够自定义图表样式。4. 学会添加注释和标注。5. 学会导出高质量图表。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '在Matplotlib中，用于保存图表的函数是？',
            options: ['plt.show()', 'plt.savefig()', 'plt.export()', 'plt.write()'],
            answer: 'plt.savefig()',
            explanation: 'plt.savefig()用于将图表保存为文件。'
          },
          {
            type: 'judge',
            question: 'Matplotlib只能创建静态图表。',
            answer: '正确',
            explanation: 'Matplotlib主要用于创建静态图表，交互式图表需要使用其他库如Plotly。'
          },
          {
            type: 'code',
            question: '编写代码创建带注释的折线图。',
            answer: 'import matplotlib.pyplot as plt\nx = [1, 2, 3, 4, 5]\ny = [10, 20, 15, 25, 30]\nplt.plot(x, y, marker=\'o\')\nplt.annotate(\'最高点\', xy=(5, 30), xytext=(4, 25), arrowprops={\'arrowstyle\': \'->\'})\nplt.show()',
            explanation: '创建折线图并添加注释。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\'月份\': [1, 2, 3, 4, 5, 6], \'销售额\': [100, 120, 90, 150, 180, 200]})\nplt.figure(figsize=(10, 6))\nplt.plot(df[\'月份\'], df[\'销售额\'], marker=\'o\', color=\'#0071e3\')\nplt.title(\'月度销售趋势\')\nplt.annotate(\'销售高峰\', xy=(6, 200), xytext=(5, 180), arrowprops=dict(arrowstyle=\'->\'))\nplt.show()',
        exercise: '创建带注释的折线图展示销售趋势。'
      },
      {
        id: '6-3',
        title: '商务图表设计原则',
        learningObjectives: ['理解视觉层次', '设计仪表盘', '创建数据故事', '优化图表可读性'],
        prerequisites: ['可视化基础', '图表进阶'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习商务图表的设计原则。学完本章后，你将能够设计专业的仪表盘、创建数据故事。'
          },
          {
            title: '知识点精讲',
            content: '视觉层次：通过大小、颜色、位置建立信息层级。仪表盘设计：整合多个图表展示关键指标。数据故事：用图表讲述数据背后的故事。可读性优化：字体大小、对比度、标签清晰度。',
            tips: ['小提示：使用视觉层级引导读者视线', '小提示：仪表盘不要超过5个核心指标', '小提示：数据故事要有开头、发展和结尾'],
            code: 'import matplotlib.pyplot as plt\nimport pandas as pd\n\nfig, axes = plt.subplots(1, 3, figsize=(15, 5))\ndf = pd.DataFrame({\'产品\': [\'A\', \'B\', \'C\'], \'销售额\': [1200, 1500, 900]})\naxes[0].bar(df[\'产品\'], df[\'销售额\'])\naxes[0].set_title(\'产品销售\')\naxes[1].pie(df[\'销售额\'], labels=df[\'产品\'], autopct=\'%1.1f%%\')\naxes[1].set_title(\'销售占比\')\naxes[2].plot([1, 2, 3], [1000, 1200, 1400], marker=\'o\')\naxes[2].set_title(\'销售趋势\')\nplt.tight_layout()\nplt.show()',
            codeExplanation: ['创建子图布局', '在不同子图中创建不同图表', '设置标题', '调整布局']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要创建数据仪表盘。问题：需要整合多个关键指标，创建专业的可视化仪表盘。分析目标：设计清晰、专业的商务仪表盘。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：确定仪表盘的核心指标。步骤2：设计布局结构。步骤3：创建各个图表组件。步骤4：统一风格和配色。步骤5：添加标题和注释。',
            tips: ['小提示：保持仪表盘简洁', '小提示：使用一致的配色方案', '小提示：突出最重要的指标']
          },
          {
            title: '技能总结',
            content: '1. 掌握视觉层次设计。2. 学会设计仪表盘。3. 能够创建数据故事。4. 理解图表可读性原则。5. 学会整合多个图表。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '仪表盘设计的核心原则是？',
            options: ['越多越好', '简洁聚焦', '色彩丰富', '动态交互'],
            answer: '简洁聚焦',
            explanation: '仪表盘应该简洁，只展示最关键的指标，避免信息过载。'
          },
          {
            type: 'judge',
            question: '数据故事需要有明确的叙事结构。',
            answer: '正确',
            explanation: '好的数据故事应该有开头、发展、高潮和结尾，引导读者理解数据含义。'
          },
          {
            type: 'code',
            question: '编写代码创建包含多个子图的仪表盘。',
            answer: 'import matplotlib.pyplot as plt\nfig, axes = plt.subplots(1, 2, figsize=(12, 5))\naxes[0].bar([\'A\', \'B\'], [100, 150])\naxes[0].set_title(\'对比\')\naxes[1].pie([30, 70], labels=[\'低\', \'高\'])\naxes[1].set_title(\'占比\')\nplt.show()',
            explanation: '创建包含柱状图和饼图的仪表盘布局。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(1, 3, figsize=(15, 5))\naxes[0].bar([\'A\', \'B\', \'C\'], [1200, 1500, 900])\naxes[0].set_title(\'产品销售\')\naxes[1].pie([1200, 1500, 900], labels=[\'A\', \'B\', \'C\'], autopct=\'%1.1f%%\')\naxes[1].set_title(\'销售占比\')\naxes[2].plot([1, 2, 3], [1000, 1200, 1400], marker=\'o\')\naxes[2].set_title(\'销售趋势\')\nplt.tight_layout()\nplt.show()',
        exercise: '创建包含多个图表的商务仪表盘。'
      },
      {
        id: '6-4',
        title: '高级可视化技巧',
        learningObjectives: ['使用Seaborn美化图表', '创建交互式图表', '地理数据可视化', '自动化报表生成'],
        prerequisites: ['Matplotlib进阶', '商务图表设计'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习高级可视化技巧。学完本章后，你将能够使用Seaborn、创建交互式图表、处理地理数据。'
          },
          {
            title: '知识点精讲',
            content: 'Seaborn：基于Matplotlib的高级可视化库，提供更美观的默认样式。交互式图表：使用Plotly创建可交互的图表。地理可视化：展示空间数据。自动化报表：定期生成可视化报告。',
            tips: ['小提示：Seaborn代码更简洁美观', '小提示：交互式图表适合网页展示', '小提示：地理数据需要GeoPandas支持'],
            code: 'import seaborn as sns\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\'类别\': [\'A\', \'A\', \'B\', \'B\'], \'值\': [10, 15, 12, 18], \'分组\': [\'X\', \'Y\', \'X\', \'Y\']})\nplt.figure(figsize=(10, 6))\nsns.barplot(data=df, x=\'类别\', y=\'值\', hue=\'分组\', palette=\'Set2\')\nplt.title(\'分组数据对比\')\nplt.show()',
            codeExplanation: ['导入Seaborn', '创建分组柱状图', '使用调色板', '设置标题']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要创建交互式数据报告。问题：需要用户能够交互探索数据。分析目标：创建交互式可视化报告。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：选择合适的可视化库。步骤2：准备数据。步骤3：创建交互式图表。步骤4：添加交互功能。步骤5：导出或嵌入报告。',
            tips: ['小提示：根据用途选择库', '小提示：保持交互简单直观', '小提示：测试交互效果']
          },
          {
            title: '技能总结',
            content: '1. 掌握Seaborn的使用。2. 学会创建交互式图表。3. 能够处理地理数据。4. 理解自动化报表流程。5. 学会选择合适的可视化工具。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: 'Seaborn是基于哪个库开发的？',
            options: ['Plotly', 'Matplotlib', 'Bokeh', 'ggplot'],
            answer: 'Matplotlib',
            explanation: 'Seaborn是在Matplotlib基础上开发的高级可视化库。'
          },
          {
            type: 'judge',
            question: '交互式图表比静态图表更好。',
            answer: '错误',
            explanation: '选择静态还是交互取决于使用场景，报告文档适合静态，网页展示适合交互。'
          },
          {
            type: 'code',
            question: '编写代码使用Seaborn创建分组柱状图。',
            answer: 'import seaborn as sns\nimport pandas as pd\ndf = pd.DataFrame({\'x\': [\'A\', \'A\', \'B\', \'B\'], \'y\': [10, 15, 12, 18], \'hue\': [\'g1\', \'g2\', \'g1\', \'g2\']})\nsns.barplot(data=df, x=\'x\', y=\'y\', hue=\'hue\')\nplt.show()',
            explanation: '使用Seaborn创建分组柱状图。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import seaborn as sns\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\'类别\': [\'A\', \'A\', \'B\', \'B\'], \'值\': [10, 15, 12, 18], \'分组\': [\'X\', \'Y\', \'X\', \'Y\']})\nplt.figure(figsize=(10, 6))\nsns.barplot(data=df, x=\'类别\', y=\'值\', hue=\'分组\', palette=\'Set2\')\nplt.title(\'分组数据对比\')\nplt.show()',
        exercise: '使用Seaborn创建美观的分组图表。'
      }
    ],
    finalProject: {
      title: '商务数据可视化报告',
      description: '综合运用本章所学技能，创建完整的商务数据可视化报告。',
      requirements: ['设计仪表盘', '创建多种图表', '编写数据故事', '生成报告'],
      dataDescription: '提供销售数据文件，包含产品、区域、时间等维度。',
      steps: ['步骤1：分析数据确定可视化目标', '步骤2：设计仪表盘布局', '步骤3：创建各维度图表', '步骤4：添加注释和标注', '步骤5：生成完整报告'],
      referenceAnswer: '最终报告应包含仪表盘、多维度图表、数据故事和关键洞察。'
    }
  },
  {
    id: '7',
    title: '电商平台专项数据分析实战',
    description: '深入学习电商平台数据分析，掌握流量、转化、复购等核心指标分析',
    skills: ['电商数据分析', '流量分析', '转化漏斗', '复购分析'],
    scenario: '电商平台运营与数据分析场景',
    difficulty: '实战',
    hasPython: true,
    chapters: [
      {
        id: '7-1',
        title: '电商流量数据分析',
        learningObjectives: ['分析流量来源', '计算流量质量指标', '评估流量渠道', '优化流量策略'],
        prerequisites: ['Python基础', '数据分析基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习电商流量数据分析方法。学完本章后，你将能够分析流量来源、计算流量质量指标、评估渠道效果。'
          },
          {
            title: '知识点精讲',
            content: '流量来源分析：分析不同渠道带来的访问量。流量质量指标：点击率(CTR)、跳出率、平均停留时间、页面浏览量(PV)。渠道评估：对比不同渠道的质量和成本。流量优化：根据分析结果优化流量策略。',
            tips: ['小提示：跳出率越低说明流量质量越高', '小提示：关注UV（独立访客）而非PV', '小提示：分析流量的真实价值'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/traffic.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\n# 按渠道统计流量\nchannel_stats = df.groupby(\'channel\').agg({\n    \'visitors\': \'sum\',\n    \'orders\': \'sum\',\n    \'revenue\': \'sum\'\n})\nchannel_stats[\'conversion_rate\'] = channel_stats[\'orders\'] / channel_stats[\'visitors\'] * 100\nprint(channel_stats.round(2))',
            codeExplanation: ['按渠道分组统计', '计算转化率', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商平台流量增长但转化不佳。问题：需要分析流量来源质量，找出低效渠道。分析目标：优化流量策略，提升转化率。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取流量数据。步骤2：分析流量来源构成。步骤3：计算流量质量指标。步骤4：评估渠道效果。步骤5：制定优化策略。',
            tips: ['小提示：区分付费和免费流量', '小提示：分析流量的长尾效应', '小提示：关注用户行为路径']
          },
          {
            title: '技能总结',
            content: '1. 掌握流量来源分析方法。2. 学会计算流量质量指标。3. 能够评估渠道效果。4. 理解流量优化策略。5. 学会基于数据优化流量。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '衡量流量质量的核心指标是？',
            options: ['PV', 'UV', '跳出率', '访问深度'],
            answer: '跳出率',
            explanation: '跳出率直接反映流量质量，跳出率越低说明用户对内容越感兴趣。'
          },
          {
            type: 'judge',
            question: 'PV越高说明网站越受欢迎。',
            answer: '错误',
            explanation: 'PV可能包含重复访问，UV（独立访客）更能反映真实用户数量。'
          },
          {
            type: 'code',
            question: '编写代码计算各渠道的转化率。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'traffic.csv\')\nchannel = df.groupby(\'channel\').agg({\'visitors\': \'sum\', \'orders\': \'sum\'})\nchannel[\'conversion\'] = channel[\'orders\'] / channel[\'visitors\'] * 100',
            explanation: '按渠道分组计算转化率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/traffic.csv\')\nchannel_stats = df.groupby(\'channel\').agg({\n    \'visitors\': \'sum\', \'orders\': \'sum\', \'revenue\': \'sum\'\n})\nchannel_stats[\'conversion_rate\'] = channel_stats[\'orders\'] / channel_stats[\'visitors\'] * 100\nprint(channel_stats.round(2))',
        exercise: '分析电商流量来源，计算各渠道转化率。'
      },
      {
        id: '7-2',
        title: '电商转化漏斗分析',
        learningObjectives: ['构建转化漏斗', '分析各环节转化率', '识别流失节点', '优化转化流程'],
        prerequisites: ['流量分析', '漏斗分析基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习电商转化漏斗分析方法。学完本章后，你将能够构建转化漏斗、分析各环节转化率、识别流失节点。'
          },
          {
            title: '知识点精讲',
            content: '转化漏斗：从访客到购买的完整路径。典型漏斗：访客→浏览→加购→下单→支付→成交。漏斗分析：计算每个环节的转化率。流失分析：找出转化瓶颈。优化策略：针对瓶颈环节优化。',
            tips: ['小提示：定义漏斗要符合实际业务流程', '小提示：计算转化率时注意分母', '小提示：对比不同渠道的漏斗表现'],
            code: 'import pandas as pd\n\nfunnel_data = pd.DataFrame({\n    \'step\': [\'访客\', \'浏览商品\', \'加入购物车\', \'下单\', \'支付\'],\n    \'users\': [10000, 6000, 2000, 1200, 1000]\n})\nfunnel_data[\'conversion\'] = funnel_data[\'users\'] / funnel_data[\'users\'].iloc[0] * 100\nfunnel_data[\'step_conversion\'] = funnel_data[\'users\'].pct_change().fillna(0) * 100\nprint(funnel_data.round(2))',
            codeExplanation: ['创建漏斗数据', '计算累计转化率', '计算步骤间转化率', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商平台转化率持续下降。问题：需要找出哪个环节流失最严重。分析目标：优化转化流程，提升整体转化率。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集各环节数据。步骤2：构建转化漏斗。步骤3：计算各环节转化率。步骤4：识别流失节点。步骤5：制定优化方案。',
            tips: ['小提示：追踪用户行为数据', '小提示：分析不同客群的漏斗差异', '小提示：A/B测试验证优化效果']
          },
          {
            title: '技能总结',
            content: '1. 掌握转化漏斗构建方法。2. 学会计算各环节转化率。3. 能够识别流失节点。4. 理解优化策略。5. 学会基于漏斗分析优化转化。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '电商转化漏斗的第一步通常是？',
            options: ['加购', '浏览商品', '访客', '下单'],
            answer: '访客',
            explanation: '转化漏斗从访客进入网站开始，然后依次是浏览、加购、下单、支付。'
          },
          {
            type: 'judge',
            question: '步骤间转化率=当前步骤用户数/第一步用户数×100%。',
            answer: '错误',
            explanation: '步骤间转化率=当前步骤用户数/上一步骤用户数×100%，累计转化率才是相对于第一步的比例。'
          },
          {
            type: 'code',
            question: '编写代码计算漏斗各环节转化率。',
            answer: 'import pandas as pd\ndata = pd.DataFrame({\'step\': [\'访客\', \'浏览\', \'加购\', \'下单\'], \'users\': [1000, 600, 200, 100]})\ndata[\'step_conv\'] = data[\'users\'].pct_change().fillna(0) * 100',
            explanation: '计算漏斗各步骤间的转化率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\nfunnel_data = pd.DataFrame({\n    \'step\': [\'访客\', \'浏览商品\', \'加入购物车\', \'下单\', \'支付\'],\n    \'users\': [10000, 6000, 2000, 1200, 1000]\n})\nfunnel_data[\'step_conversion\'] = funnel_data[\'users\'].pct_change().fillna(0) * 100\nprint(funnel_data.round(2))',
        exercise: '构建电商转化漏斗，分析各环节流失率。'
      },
      {
        id: '7-3',
        title: '电商复购与用户价值分析',
        learningObjectives: ['分析用户复购行为', '计算用户生命周期价值', '识别高价值用户', '制定复购策略'],
        prerequisites: ['用户分析', 'RFM模型'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习电商复购和用户价值分析方法。学完本章后，你将能够分析复购行为、计算LTV、识别高价值用户。'
          },
          {
            title: '知识点精讲',
            content: '复购率分析：计算用户重复购买比例。用户生命周期价值(LTV)：用户在整个生命周期内贡献的总价值。高价值用户识别：使用RFM模型。复购策略：提升用户忠诚度和复购率。',
            tips: ['小提示：LTV=平均订单价值×购买频次×生命周期', '小提示：复购率=复购用户数/总用户数×100%', '小提示：高复购率比高客单价更重要'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_purchase.csv\')\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\n# 计算复购率\nuser_purchase_count = df.groupby(\'user_id\')[\'order_id\'].nunique()\nrepurchase_rate = (user_purchase_count >= 2).mean() * 100\nprint(f"复购率: {repurchase_rate:.2f}%")\n# 计算LTV\navg_order_value = df[\'amount\'].mean()\npurchase_freq = user_purchase_count.mean()\nltv = avg_order_value * purchase_freq\nprint(f"LTV: {ltv:.2f}")',
            codeExplanation: ['计算复购率', '计算平均订单价值', '计算购买频次', '计算LTV']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商平台用户复购率低。问题：需要分析复购行为，找出提升复购的方法。分析目标：提升用户复购率和LTV。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取用户购买数据。步骤2：计算复购率。步骤3：计算LTV。步骤4：识别高价值用户。步骤5：制定复购提升策略。',
            tips: ['小提示：分析不同用户群体的复购差异', '小提示：关注购买间隔分布', '小提示：设计会员体系提升复购']
          },
          {
            title: '技能总结',
            content: '1. 掌握复购率计算方法。2. 学会计算用户LTV。3. 能够识别高价值用户。4. 理解复购提升策略。5. 学会基于数据优化用户留存。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: 'LTV的计算公式是？',
            options: ['客单价×购买频次', '客单价×购买频次×生命周期', '客单价×复购率', '客单价×用户数'],
            answer: '客单价×购买频次×生命周期',
            explanation: 'LTV=平均订单价值×购买频次×用户生命周期长度。'
          },
          {
            type: 'judge',
            question: '复购率越高越好。',
            answer: '正确',
            explanation: '复购率高说明用户忠诚度高，是健康业务的重要指标。'
          },
          {
            type: 'code',
            question: '编写代码计算复购率和LTV。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'user_purchase.csv\')\npurchase_count = df.groupby(\'user_id\')[\'order_id\'].nunique()\nrepurchase_rate = (purchase_count >= 2).mean() * 100\nltv = df[\'amount\'].mean() * purchase_count.mean()',
            explanation: '计算复购率和LTV。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/user_purchase.csv\')\nuser_purchase_count = df.groupby(\'user_id\')[\'order_id\'].nunique()\nrepurchase_rate = (user_purchase_count >= 2).mean() * 100\nprint(f"复购率: {repurchase_rate:.2f}%")',
        exercise: '分析用户复购行为，计算复购率和LTV。'
      },
      {
        id: '7-4',
        title: '电商数据分析综合实战',
        learningObjectives: ['整合电商数据', '进行综合分析', '生成分析报告', '提出业务建议'],
        prerequisites: ['流量分析', '转化分析', '复购分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将进行电商数据分析综合实战。学完本章后，你将能够整合多维度数据、进行综合分析、生成专业报告。'
          },
          {
            title: '知识点精讲',
            content: '数据整合：整合流量、转化、复购等多维度数据。综合分析：从流量到复购的全链路分析。报告生成：结构化的分析报告。业务建议：基于数据的可执行建议。',
            tips: ['小提示：数据整合要注意时间对齐', '小提示：分析要逻辑清晰有层次', '小提示：建议要具体可落地'],
            code: 'import pandas as pd\n\n# 读取多维度数据\ntraffic = pd.read_csv(\'/data/traffic.csv\')\nsales = pd.read_csv(\'/data/sales.csv\')\nusers = pd.read_csv(\'/data/users.csv\')\n\n# 数据整合\ntraffic[\'date\'] = pd.to_datetime(traffic[\'date\'])\nsales[\'date\'] = pd.to_datetime(sales[\'date\'])\n\n# 综合分析\ndaily_data = traffic.groupby(\'date\')[\'visitors\'].sum().reset_index()\ndaily_sales = sales.groupby(\'date\')[\'amount\'].sum().reset_index()\nmerged = pd.merge(daily_data, daily_sales, on=\'date\')\nmerged[\'conversion_value\'] = merged[\'amount\'] / merged[\'visitors\']\nprint(merged.head())',
            codeExplanation: ['读取多维度数据', '转换日期', '按日期汇总', '合并数据', '计算访问价值']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某电商平台需要进行月度数据分析。问题：需要整合多维度数据，提供综合分析报告。分析目标：生成完整的电商数据分析报告。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集多维度数据。步骤2：数据清洗和整合。步骤3：进行各维度分析。步骤4：综合分析和洞察。步骤5：生成报告和建议。',
            tips: ['小提示：建立数据仓库或数据集市', '小提示：使用可视化展示分析结果', '小提示：报告要有明确的结论和建议']
          },
          {
            title: '技能总结',
            content: '1. 掌握多维度数据整合方法。2. 学会进行综合分析。3. 能够生成专业报告。4. 理解报告结构。5. 学会基于数据提出业务建议。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '电商数据分析的核心目标是？',
            options: ['收集数据', '生成报告', '驱动业务增长', '技术展示'],
            answer: '驱动业务增长',
            explanation: '数据分析的最终目标是通过洞察驱动业务决策和增长。'
          },
          {
            type: 'judge',
            question: '分析报告只需要展示数据即可。',
            answer: '错误',
            explanation: '分析报告需要包含数据、分析、洞察和可执行的建议。'
          },
          {
            type: 'code',
            question: '编写代码整合流量和销售数据进行分析。',
            answer: 'import pandas as pd\ntraffic = pd.read_csv(\'traffic.csv\')\nsales = pd.read_csv(\'sales.csv\')\ntraffic[\'date\'] = pd.to_datetime(traffic[\'date\'])\nsales[\'date\'] = pd.to_datetime(sales[\'date\'])\nmerged = pd.merge(traffic.groupby(\'date\').sum().reset_index(), sales.groupby(\'date\').sum().reset_index(), on=\'date\')',
            explanation: '整合流量和销售数据进行综合分析。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ntraffic = pd.read_csv(\'/data/traffic.csv\')\nsales = pd.read_csv(\'/data/sales.csv\')\ntraffic[\'date\'] = pd.to_datetime(traffic[\'date\'])\nsales[\'date\'] = pd.to_datetime(sales[\'date\'])\ndaily_traffic = traffic.groupby(\'date\')[\'visitors\'].sum().reset_index()\ndaily_sales = sales.groupby(\'date\')[\'amount\'].sum().reset_index()\nmerged = pd.merge(daily_traffic, daily_sales, on=\'date\')\nprint(merged.head())',
        exercise: '整合电商多维度数据，进行综合分析。'
      }
    ],
    finalProject: {
      title: '电商平台数据分析报告',
      description: '综合运用本章所学技能，完成电商平台完整数据分析报告。',
      requirements: ['流量分析', '转化分析', '复购分析', '综合洞察'],
      dataDescription: '提供电商平台的流量、销售、用户数据文件。',
      steps: ['步骤1：整合多维度数据', '步骤2：分析流量来源和质量', '步骤3：分析转化漏斗', '步骤4：分析复购和LTV', '步骤5：生成综合分析报告'],
      referenceAnswer: '最终报告应包含流量分析、转化分析、用户分析和业务建议。'
    }
  },
  {
    id: '8',
    title: '市场推广投放数据分析实战',
    description: '掌握市场推广投放数据分析技能，学会优化广告投放策略',
    skills: ['投放分析', 'ROI计算', '渠道优化', '效果评估'],
    scenario: '市场推广与广告投放场景',
    difficulty: '实战',
    hasPython: true,
    chapters: [
      {
        id: '8-1',
        title: '投放数据基础分析',
        learningObjectives: ['分析投放渠道', '计算投放指标', '评估投放效果', '识别优质渠道'],
        prerequisites: ['数据分析基础', 'Python基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习投放数据基础分析方法。学完本章后，你将能够分析投放渠道、计算投放指标、评估投放效果。'
          },
          {
            title: '知识点精讲',
            content: '投放渠道分析：分析不同渠道的投放表现。核心指标：曝光量、点击量、点击率(CTR)、转化率、成本、ROI。效果评估：对比不同渠道的投入产出比。优质渠道识别：找出高ROI的投放渠道。',
            tips: ['小提示：CTR=点击量/曝光量×100%', '小提示：ROI=增量收益/投放成本×100%', '小提示：关注转化成本而非单纯曝光'],
            code: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/ad投放.csv\')\n# 计算核心指标\ndf[\'ctr\'] = df[\'clicks\'] / df[\'impressions\'] * 100\ndf[\'conversion_rate\'] = df[\'conversions\'] / df[\'clicks\'] * 100\ndf[\'cpc\'] = df[\'cost\'] / df[\'clicks\']\ndf[\'cpa\'] = df[\'cost\'] / df[\'conversions\']\ndf[\'roi\'] = (df[\'revenue\'] - df[\'cost\']) / df[\'cost\'] * 100\nprint(df[[\'channel\', \'ctr\', \'cpc\', \'cpa\', \'roi\']].round(2))',
            codeExplanation: ['计算CTR', '计算转化率', '计算CPC', '计算CPA', '计算ROI']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司在多个渠道投放广告。问题：需要评估各渠道效果，优化投放策略。分析目标：找出优质渠道，优化投放预算分配。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：读取投放数据。步骤2：计算核心指标。步骤3：评估各渠道效果。步骤4：识别优质渠道。步骤5：优化投放策略。',
            tips: ['小提示：区分品牌广告和效果广告', '小提示：关注长期效果而非短期', '小提示：分析投放时段效果']
          },
          {
            title: '技能总结',
            content: '1. 掌握投放数据基础分析方法。2. 学会计算核心投放指标。3. 能够评估投放效果。4. 理解渠道优化策略。5. 学会识别优质渠道。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: 'CPC的计算公式是？',
            options: ['总成本/曝光量', '总成本/点击量', '总成本/转化量', '点击量/曝光量'],
            answer: '总成本/点击量',
            explanation: 'CPC=总成本/点击量，表示获取一次点击的平均成本。'
          },
          {
            type: 'judge',
            question: 'CTR越高说明投放效果越好。',
            answer: '错误',
            explanation: 'CTR高不代表转化好，需要综合看转化率和ROI。'
          },
          {
            type: 'code',
            question: '编写代码计算投放核心指标。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'ad_data.csv\')\ndf[\'ctr\'] = df[\'clicks\'] / df[\'impressions\'] * 100\ndf[\'cpc\'] = df[\'cost\'] / df[\'clicks\']\ndf[\'roi\'] = (df[\'revenue\'] - df[\'cost\']) / df[\'cost\'] * 100',
            explanation: '计算CTR、CPC和ROI。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.read_csv(\'/data/ad投放.csv\')\ndf[\'ctr\'] = df[\'clicks\'] / df[\'impressions\'] * 100\ndf[\'cpc\'] = df[\'cost\'] / df[\'clicks\']\ndf[\'roi\'] = (df[\'revenue\'] - df[\'cost\']) / df[\'cost\'] * 100\nprint(df[[\'channel\', \'ctr\', \'cpc\', \'roi\']].round(2))',
        exercise: '分析投放数据，计算核心指标，评估各渠道效果。'
      },
      {
        id: '8-2',
        title: '投放效果归因分析',
        learningObjectives: ['理解归因模型', '应用归因分析', '分析转化路径', '优化投放策略'],
        prerequisites: ['投放分析', '用户行为分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习投放效果归因分析方法。学完本章后，你将能够理解归因模型、应用归因分析、优化投放策略。'
          },
          {
            title: '知识点精讲',
            content: '归因模型：确定哪个渠道贡献了转化。常见模型：首次接触归因、最后接触归因、线性归因、时间衰减归因。转化路径分析：追踪用户从接触到转化的完整路径。归因优化：根据归因结果优化投放分配。',
            tips: ['小提示：没有完美的归因模型', '小提示：结合业务场景选择模型', '小提示：定期评估归因效果'],
            code: 'import pandas as pd\n\n# 简化的归因分析\ndf = pd.DataFrame({\n    \'user_id\': [1, 2, 3, 4, 5],\n    \'first_channel\': [\'A\', \'B\', \'A\', \'C\', \'B\'],\n    \'last_channel\': [\'B\', \'C\', \'C\', \'A\', \'A\'],\n    \'converted\': [1, 1, 0, 1, 0]\n})\n# 首次接触归因\nfirst_touch = df[df[\'converted\'] == 1].groupby(\'first_channel\')[\'user_id\'].count()\n# 最后接触归因\nlast_touch = df[df[\'converted\'] == 1].groupby(\'last_channel\')[\'user_id\'].count()\nprint("首次接触归因:", first_touch.to_dict())\nprint("最后接触归因:", last_touch.to_dict())',
            codeExplanation: ['创建归因数据', '首次接触归因', '最后接触归因', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司多渠道投放但转化归因不清晰。问题：需要确定各渠道对转化的真实贡献。分析目标：应用归因模型，优化投放策略。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集用户接触数据。步骤2：选择归因模型。步骤3：进行归因分析。步骤4：评估各渠道贡献。步骤5：优化投放预算。',
            tips: ['小提示：使用多触点数据', '小提示：考虑时间因素', '小提示：验证归因结果']
          },
          {
            title: '技能总结',
            content: '1. 掌握归因模型概念。2. 学会应用归因分析。3. 能够分析转化路径。4. 理解归因优化策略。5. 学会基于归因优化投放。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '将转化100%归因给最后接触渠道的模型是？',
            options: ['首次接触归因', '最后接触归因', '线性归因', '时间衰减归因'],
            answer: '最后接触归因',
            explanation: '最后接触归因将所有转化功劳归于用户最后接触的渠道。'
          },
          {
            type: 'judge',
            question: '线性归因将转化平均分配给所有接触渠道。',
            answer: '正确',
            explanation: '线性归因认为每个接触点对转化的贡献相同。'
          },
          {
            type: 'code',
            question: '编写代码实现首次接触和最后接触归因。',
            answer: 'import pandas as pd\ndf = pd.DataFrame({\'user\': [1, 2], \'first\': [\'A\', \'B\'], \'last\': [\'B\', \'A\'], \'converted\': [1, 1]})\nfirst = df[df[\'converted\'] == 1].groupby(\'first\')[\'user\'].count()\nlast = df[df[\'converted\'] == 1].groupby(\'last\')[\'user\'].count()',
            explanation: '实现首次接触和最后接触归因。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'user_id\': [1, 2, 3, 4, 5],\n    \'first_channel\': [\'A\', \'B\', \'A\', \'C\', \'B\'],\n    \'last_channel\': [\'B\', \'C\', \'C\', \'A\', \'A\'],\n    \'converted\': [1, 1, 0, 1, 0]\n})\nfirst_touch = df[df[\'converted\'] == 1].groupby(\'first_channel\')[\'user_id\'].count()\nlast_touch = df[df[\'converted\'] == 1].groupby(\'last_channel\')[\'user_id\'].count()\nprint(first_touch)\nprint(last_touch)',
        exercise: '应用归因模型分析投放效果。'
      },
      {
        id: '8-3',
        title: '投放预算优化',
        learningObjectives: ['分析预算分配', '优化投放策略', '预测投放效果', '评估预算效果'],
        prerequisites: ['投放分析', '归因分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习投放预算优化方法。学完本章后，你将能够分析预算分配、优化投放策略、预测投放效果。'
          },
          {
            title: '知识点精讲',
            content: '预算分配分析：分析当前预算分配情况。边际效益分析：评估每增加一元预算带来的收益。预算优化：将预算从低效渠道转移到高效渠道。效果预测：基于历史数据预测不同预算方案的效果。',
            tips: ['小提示：预算优化是动态过程', '小提示：考虑渠道容量限制', '小提示：定期评估优化效果'],
            code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'channel\': [\'A\', \'B\', \'C\'],\n    \'budget\': [10000, 15000, 5000],\n    \'revenue\': [25000, 30000, 8000]\n})\ndf[\'roi\'] = (df[\'revenue\'] - df[\'budget\']) / df[\'budget\'] * 100\ndf[\'efficiency\'] = df[\'revenue\'] / df[\'budget\']\nprint(df.sort_values(\'efficiency\', ascending=False))',
            codeExplanation: ['计算ROI', '计算投入产出比', '按效率排序']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司有固定投放预算但效果不佳。问题：需要优化预算分配，提升整体ROI。分析目标：优化预算分配，最大化收益。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集预算和效果数据。步骤2：计算各渠道效率。步骤3：分析边际效益。步骤4：制定优化方案。步骤5：监控优化效果。',
            tips: ['小提示：不要把所有预算放在一个渠道', '小提示：考虑品牌和效果的平衡', '小提示：设置预算测试周期']
          },
          {
            title: '技能总结',
            content: '1. 掌握预算分配分析方法。2. 学会评估渠道效率。3. 能够优化预算分配。4. 理解边际效益分析。5. 学会预测投放效果。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '预算优化的核心目标是？',
            options: ['最大化曝光', '最大化点击', '最大化ROI', '最大化转化'],
            answer: '最大化ROI',
            explanation: '预算优化的核心目标是在有限预算内实现最大的投资回报率。'
          },
          {
            type: 'judge',
            question: '预算应该全部投入到最高ROI的渠道。',
            answer: '错误',
            explanation: '需要考虑渠道容量和风险分散，不能把所有鸡蛋放在一个篮子里。'
          },
          {
            type: 'code',
            question: '编写代码分析渠道效率并排序。',
            answer: 'import pandas as pd\ndf = pd.DataFrame({\'channel\': [\'A\', \'B\'], \'budget\': [1000, 2000], \'revenue\': [3000, 3500]})\ndf[\'efficiency\'] = df[\'revenue\'] / df[\'budget\']\nprint(df.sort_values(\'efficiency\', ascending=False))',
            explanation: '计算渠道效率并排序。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'channel\': [\'A\', \'B\', \'C\'],\n    \'budget\': [10000, 15000, 5000],\n    \'revenue\': [25000, 30000, 8000]\n})\ndf[\'roi\'] = (df[\'revenue\'] - df[\'budget\']) / df[\'budget\'] * 100\ndf[\'efficiency\'] = df[\'revenue\'] / df[\'budget\']\nprint(df.sort_values(\'efficiency\', ascending=False))',
        exercise: '分析预算分配，优化投放策略。'
      },
      {
        id: '8-4',
        title: '投放数据分析综合实战',
        learningObjectives: ['整合投放数据', '进行综合分析', '生成投放报告', '提出优化建议'],
        prerequisites: ['投放分析', '归因分析', '预算优化'],
        sections: [
          {
            title: '学习目标',
            content: '本章将进行投放数据分析综合实战。学完本章后，你将能够整合投放数据、进行综合分析、生成专业报告。'
          },
          {
            title: '知识点精讲',
            content: '数据整合：整合投放、转化、归因等多维度数据。综合分析：从投放效果到归因分析的全链路分析。报告生成：结构化的投放分析报告。优化建议：基于数据的可执行建议。',
            tips: ['小提示：数据整合要注意时间范围一致', '小提示：分析要有明确的业务目标', '小提示：建议要具体可执行'],
            code: 'import pandas as pd\n\n# 整合多维度数据\nad_data = pd.read_csv(\'/data/ad_data.csv\')\nconversion_data = pd.read_csv(\'/data/conversion_data.csv\')\nuser_path = pd.read_csv(\'/data/user_path.csv\')\n\n# 综合分析\nad_data[\'date\'] = pd.to_datetime(ad_data[\'date\'])\ndaily_performance = ad_data.groupby(\'date\').agg({\n    \'cost\': \'sum\',\n    \'clicks\': \'sum\',\n    \'conversions\': \'sum\',\n    \'revenue\': \'sum\'\n})\ndaily_performance[\'roi\'] = (daily_performance[\'revenue\'] - daily_performance[\'cost\']) / daily_performance[\'cost\'] * 100\nprint(daily_performance.round(2))',
            codeExplanation: ['读取多维度数据', '转换日期', '按日期汇总', '计算ROI', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要评估季度投放效果。问题：需要整合多维度数据，提供综合分析报告。分析目标：生成完整的投放分析报告和优化建议。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集多维度投放数据。步骤2：数据清洗和整合。步骤3：进行各维度分析。步骤4：综合分析和洞察。步骤5：生成报告和建议。',
            tips: ['小提示：建立数据看板', '小提示：跟踪关键指标变化', '小提示：对比目标和实际']
          },
          {
            title: '技能总结',
            content: '1. 掌握多维度数据整合方法。2. 学会进行综合分析。3. 能够生成专业报告。4. 理解报告结构。5. 学会基于数据提出优化建议。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '投放数据分析的核心目标是？',
            options: ['收集数据', '展示报告', '优化投放效果', '技术展示'],
            answer: '优化投放效果',
            explanation: '投放分析的最终目标是通过数据洞察优化投放效果，提升ROI。'
          },
          {
            type: 'judge',
            question: '投放报告只需要展示数据即可。',
            answer: '错误',
            explanation: '投放报告需要包含数据、分析、洞察和可执行的优化建议。'
          },
          {
            type: 'code',
            question: '编写代码整合投放和转化数据进行分析。',
            answer: 'import pandas as pd\nad = pd.read_csv(\'ad_data.csv\')\nconv = pd.read_csv(\'conversion_data.csv\')\nad[\'date\'] = pd.to_datetime(ad[\'date\'])\nconv[\'date\'] = pd.to_datetime(conv[\'date\'])\nmerged = pd.merge(ad.groupby(\'date\').sum(), conv.groupby(\'date\').sum(), on=\'date\')',
            explanation: '整合投放和转化数据进行综合分析。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\nad_data = pd.read_csv(\'/data/ad_data.csv\')\nad_data[\'date\'] = pd.to_datetime(ad_data[\'date\'])\ndaily_performance = ad_data.groupby(\'date\').agg({\n    \'cost\': \'sum\', \'clicks\': \'sum\', \'conversions\': \'sum\', \'revenue\': \'sum\'\n})\ndaily_performance[\'roi\'] = (daily_performance[\'revenue\'] - daily_performance[\'cost\']) / daily_performance[\'cost\'] * 100\nprint(daily_performance.round(2))',
        exercise: '整合投放多维度数据，进行综合分析。'
      }
    ],
    finalProject: {
      title: '市场推广投放分析报告',
      description: '综合运用本章所学技能，完成市场推广投放分析报告。',
      requirements: ['投放效果分析', '归因分析', '预算优化', '综合洞察'],
      dataDescription: '提供投放数据、转化数据、用户路径数据文件。',
      steps: ['步骤1：整合多维度投放数据', '步骤2：分析投放效果指标', '步骤3：进行归因分析', '步骤4：优化预算分配', '步骤5：生成投放分析报告'],
      referenceAnswer: '最终报告应包含投放效果分析、归因分析、预算优化建议。'
    }
  },
  {
    id: '9',
    title: '竞品行业数据对比分析实战',
    description: '学会收集和分析竞品数据，掌握行业对比分析方法',
    skills: ['竞品分析', '行业对比', '市场洞察', '基准分析'],
    scenario: '市场竞争分析与战略决策场景',
    difficulty: '实战',
    hasPython: true,
    chapters: [
      {
        id: '9-1',
        title: '竞品数据收集与整理',
        learningObjectives: ['收集竞品数据', '整理数据格式', '建立竞品数据库', '数据质量评估'],
        prerequisites: ['数据分析基础', 'Python基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习竞品数据收集与整理方法。学完本章后，你将能够收集竞品数据、整理数据格式、建立竞品数据库。'
          },
          {
            title: '知识点精讲',
            content: '竞品数据来源：公开报告、行业网站、社交媒体、新闻媒体。数据类型：产品信息、价格数据、用户评价、市场份额。数据整理：统一格式、清洗数据、标准化处理。数据库建立：结构化存储、便于查询分析。',
            tips: ['小提示：数据来源要可靠', '小提示：注意数据版权', '小提示：定期更新数据'],
            code: 'import pandas as pd\n\n# 竞品数据结构\ncompetitor_data = pd.DataFrame({\n    \'company\': [\'竞品A\', \'竞品B\', \'竞品C\'],\n    \'product_name\': [\'产品X\', \'产品Y\', \'产品Z\'],\n    \'price\': [99, 129, 79],\n    \'rating\': [4.5, 4.2, 4.7],\n    \'market_share\': [0.3, 0.25, 0.15]\n})\nprint(competitor_data)',
            codeExplanation: ['创建竞品数据结构', '包含公司、产品、价格、评分、市场份额', '输出数据']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要了解竞争对手情况。问题：需要收集和整理竞品数据进行分析。分析目标：建立竞品数据库，支持竞争分析。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：确定竞品范围。步骤2：收集数据来源。步骤3：整理数据格式。步骤4：清洗数据。步骤5：建立数据库。',
            tips: ['小提示：明确竞品定义', '小提示：多个来源交叉验证', '小提示：建立数据更新机制']
          },
          {
            title: '技能总结',
            content: '1. 掌握竞品数据收集方法。2. 学会整理数据格式。3. 能够建立竞品数据库。4. 理解数据质量评估。5. 学会管理竞品数据。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '竞品数据收集的核心原则是？',
            options: ['越多越好', '可靠准确', '最新最全', '来源唯一'],
            answer: '可靠准确',
            explanation: '数据质量比数量更重要，可靠准确是数据收集的核心原则。'
          },
          {
            type: 'judge',
            question: '竞品数据收集后不需要清洗。',
            answer: '错误',
            explanation: '原始数据往往存在格式不一致、缺失值等问题，需要清洗处理。'
          },
          {
            type: 'code',
            question: '编写代码创建竞品数据结构。',
            answer: 'import pandas as pd\ndata = pd.DataFrame({\n    \'company\': [\'A\', \'B\'], \n    \'price\': [100, 150], \n    \'rating\': [4.5, 4.2]\n})\nprint(data)',
            explanation: '创建包含竞品公司、价格、评分的数据结构。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ncompetitor_data = pd.DataFrame({\n    \'company\': [\'竞品A\', \'竞品B\', \'竞品C\'],\n    \'product_name\': [\'产品X\', \'产品Y\', \'产品Z\'],\n    \'price\': [99, 129, 79],\n    \'rating\': [4.5, 4.2, 4.7],\n    \'market_share\': [0.3, 0.25, 0.15]\n})\nprint(competitor_data)',
        exercise: '收集并整理竞品数据，建立竞品数据库。'
      },
      {
        id: '9-2',
        title: '竞品对比分析方法',
        learningObjectives: ['进行竞品对比', '分析竞争优势', '识别市场机会', '制定竞争策略'],
        prerequisites: ['竞品数据收集', '数据分析基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习竞品对比分析方法。学完本章后，你将能够进行竞品对比、分析竞争优势、识别市场机会。'
          },
          {
            title: '知识点精讲',
            content: '竞品对比维度：产品功能、价格、用户体验、市场份额。竞争优势分析：SWOT分析、差异化分析。市场机会识别：市场空白、用户需求缺口。竞争策略制定：基于分析结果制定策略。',
            tips: ['小提示：对比维度要客观', '小提示：关注用户视角', '小提示：动态跟踪变化'],
            code: 'import pandas as pd\n\ncompetitor_data = pd.DataFrame({\n    \'company\': [\'竞品A\', \'竞品B\', \'本公司\'],\n    \'price\': [99, 129, 119],\n    \'features\': [5, 8, 7],\n    \'rating\': [4.5, 4.2, 4.6],\n    \'market_share\': [0.3, 0.25, 0.2]\n})\n# 对比分析\ncompetitor_data[\'price_score\'] = (1 / competitor_data[\'price\']) * 100\ncompetitor_data[\'overall_score\'] = (\n    competitor_data[\'price_score\'] * 0.3 + \n    competitor_data[\'features\'] * 10 + \n    competitor_data[\'rating\'] * 10\n)\nprint(competitor_data.sort_values(\'overall_score\', ascending=False))',
            codeExplanation: ['创建对比数据', '计算价格得分', '计算综合得分', '按得分排序']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要评估市场竞争态势。问题：需要对比分析竞品，找出竞争优势和机会。分析目标：制定竞争策略，提升市场地位。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：确定对比维度。步骤2：收集数据。步骤3：进行对比分析。步骤4：识别优势和机会。步骤5：制定策略。',
            tips: ['小提示：选择关键维度', '小提示：量化对比指标', '小提示：结合定性分析']
          },
          {
            title: '技能总结',
            content: '1. 掌握竞品对比分析方法。2. 学会分析竞争优势。3. 能够识别市场机会。4. 理解SWOT分析。5. 学会制定竞争策略。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '竞品对比分析的核心目的是？',
            options: ['了解竞品', '找出差距', '制定策略', '报告展示'],
            answer: '制定策略',
            explanation: '竞品分析的最终目的是为了制定有效的竞争策略。'
          },
          {
            type: 'judge',
            question: 'SWOT分析只分析内部因素。',
            answer: '错误',
            explanation: 'SWOT分析包括内部优势(Strengths)、劣势(Weaknesses)和外部机会(Opportunities)、威胁(Threats)。'
          },
          {
            type: 'code',
            question: '编写代码进行竞品综合评分对比。',
            answer: 'import pandas as pd\ndata = pd.DataFrame({\n    \'company\': [\'A\', \'B\', \'C\'], \n    \'price\': [100, 150, 120], \n    \'features\': [5, 8, 7]\n})\ndata[\'score\'] = (1/data[\'price\'])*100 + data[\'features\']*10\nprint(data.sort_values(\'score\', ascending=False))',
            explanation: '计算竞品综合得分并排序。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ncompetitor_data = pd.DataFrame({\n    \'company\': [\'竞品A\', \'竞品B\', \'本公司\'],\n    \'price\': [99, 129, 119],\n    \'features\': [5, 8, 7],\n    \'rating\': [4.5, 4.2, 4.6]\n})\ncompetitor_data[\'overall_score\'] = (\n    (1 / competitor_data[\'price\']) * 100 * 0.3 + \n    competitor_data[\'features\'] * 10 + \n    competitor_data[\'rating\'] * 10\n)\nprint(competitor_data.sort_values(\'overall_score\', ascending=False))',
        exercise: '进行竞品对比分析，计算综合得分。'
      },
      {
        id: '9-3',
        title: '行业趋势分析',
        learningObjectives: ['分析行业趋势', '预测市场变化', '识别新兴机会', '制定战略规划'],
        prerequisites: ['竞品分析', '趋势分析基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习行业趋势分析方法。学完本章后，你将能够分析行业趋势、预测市场变化、识别新兴机会。'
          },
          {
            title: '知识点精讲',
            content: '行业趋势分析：分析市场规模、增长率、技术发展。趋势预测：基于历史数据预测未来发展。新兴机会识别：新技术、新需求、新模式。战略规划：基于趋势制定长期规划。',
            tips: ['小提示：多数据源验证趋势', '小提示：关注技术变革', '小提示：分析政策影响'],
            code: 'import pandas as pd\n\nindustry_data = pd.DataFrame({\n    \'year\': [2019, 2020, 2021, 2022, 2023],\n    \'market_size\': [100, 120, 150, 180, 220],\n    \'growth_rate\': [0.15, 0.20, 0.25, 0.20, 0.22]\n})\n# 趋势分析\nindustry_data[\'cagr\'] = (\n    (industry_data[\'market_size\'].iloc[-1] / industry_data[\'market_size\'].iloc[0]) ** (1/4) - 1\n) * 100\nprint(f"复合年增长率: {industry_data[\'cagr\'].iloc[-1]:.2f}%")\nprint(industry_data)',
            codeExplanation: ['创建行业数据', '计算复合年增长率', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要制定长期战略规划。问题：需要了解行业发展趋势，识别未来机会。分析目标：制定符合行业趋势的战略规划。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集行业数据。步骤2：分析历史趋势。步骤3：预测未来发展。步骤4：识别新兴机会。步骤5：制定战略规划。',
            tips: ['小提示：关注长期趋势而非短期波动', '小提示：分析技术发展方向', '小提示：考虑宏观经济影响']
          },
          {
            title: '技能总结',
            content: '1. 掌握行业趋势分析方法。2. 学会预测市场变化。3. 能够识别新兴机会。4. 理解趋势分析框架。5. 学会制定战略规划。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: 'CAGR代表什么？',
            options: ['年增长率', '复合年增长率', '平均增长率', '总增长率'],
            answer: '复合年增长率',
            explanation: 'CAGR(Compound Annual Growth Rate)是复合年增长率，反映长期增长趋势。'
          },
          {
            type: 'judge',
            question: '行业趋势分析只需要看市场规模。',
            answer: '错误',
            explanation: '行业趋势分析需要综合考虑市场规模、增长率、技术发展、政策变化等多方面因素。'
          },
          {
            type: 'code',
            question: '编写代码计算行业复合年增长率。',
            answer: 'import pandas as pd\ndata = pd.DataFrame({\'year\': [2020, 2021, 2022, 2023], \'size\': [100, 120, 150, 180]})\ncagr = ((data[\'size\'].iloc[-1] / data[\'size\'].iloc[0]) ** (1/3) - 1) * 100\nprint(f"CAGR: {cagr:.2f}%")',
            explanation: '计算行业复合年增长率。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\nindustry_data = pd.DataFrame({\n    \'year\': [2019, 2020, 2021, 2022, 2023],\n    \'market_size\': [100, 120, 150, 180, 220]\n})\ncagr = ((industry_data[\'market_size\'].iloc[-1] / industry_data[\'market_size\'].iloc[0]) ** (1/4) - 1) * 100\nprint(f"复合年增长率: {cagr:.2f}%")',
        exercise: '分析行业趋势，计算复合年增长率。'
      },
      {
        id: '9-4',
        title: '竞品分析综合实战',
        learningObjectives: ['整合竞品数据', '进行综合分析', '生成分析报告', '提出战略建议'],
        prerequisites: ['竞品对比', '趋势分析'],
        sections: [
          {
            title: '学习目标',
            content: '本章将进行竞品分析综合实战。学完本章后，你将能够整合竞品数据、进行综合分析、生成专业报告。'
          },
          {
            title: '知识点精讲',
            content: '数据整合：整合竞品、行业、市场多维度数据。综合分析：从竞品对比到行业趋势的全维度分析。报告生成：结构化的竞品分析报告。战略建议：基于分析结果提出可执行建议。',
            tips: ['小提示：分析要有逻辑框架', '小提示：数据要支持结论', '小提示：建议要具体可行'],
            code: 'import pandas as pd\n\n# 整合多维度数据\ncompetitor = pd.read_csv(\'/data/competitor.csv\')\nindustry = pd.read_csv(\'/data/industry.csv\')\nmarket = pd.read_csv(\'/data/market.csv\')\n\n# 综合分析\ncompetitor[\'competitive_position\'] = (\n    competitor[\'market_share\'] / competitor[\'market_share\'].sum() * 100\n)\nprint(competitor[[\'company\', \'market_share\', \'competitive_position\']])',
            codeExplanation: ['读取多维度数据', '计算竞争地位', '输出结果']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要全面评估竞争环境。问题：需要整合多维度数据，提供综合分析报告。分析目标：生成完整的竞品分析报告和战略建议。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集多维度数据。步骤2：数据整合和清洗。步骤3：进行竞品对比分析。步骤4：分析行业趋势。步骤5：生成报告和建议。',
            tips: ['小提示：建立分析框架', '小提示：使用可视化辅助分析', '小提示：报告要简洁有力']
          },
          {
            title: '技能总结',
            content: '1. 掌握多维度数据整合方法。2. 学会进行综合分析。3. 能够生成专业报告。4. 理解报告结构。5. 学会基于分析提出战略建议。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '竞品分析的最终目的是？',
            options: ['了解竞品', '写报告', '制定战略', '展示分析能力'],
            answer: '制定战略',
            explanation: '竞品分析的最终目的是为企业制定竞争战略提供依据。'
          },
          {
            type: 'judge',
            question: '竞品分析报告只需要展示数据即可。',
            answer: '错误',
            explanation: '竞品分析报告需要包含数据、分析、洞察和可执行的战略建议。'
          },
          {
            type: 'code',
            question: '编写代码整合竞品和市场数据进行分析。',
            answer: 'import pandas as pd\ncompetitor = pd.read_csv(\'competitor.csv\')\nmarket = pd.read_csv(\'market.csv\')\ncompetitor[\'share_pct\'] = competitor[\'share\'] / competitor[\'share\'].sum() * 100',
            explanation: '整合竞品和市场数据，计算市场份额占比。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ncompetitor = pd.DataFrame({\n    \'company\': [\'A\', \'B\', \'C\'],\n    \'market_share\': [0.3, 0.25, 0.2]\n})\ncompetitor[\'position\'] = competitor[\'market_share\'] / competitor[\'market_share\'].sum() * 100\nprint(competitor)',
        exercise: '整合竞品多维度数据，进行综合分析。'
      }
    ],
    finalProject: {
      title: '竞品行业分析报告',
      description: '综合运用本章所学技能，完成竞品行业分析报告。',
      requirements: ['竞品数据收集', '竞品对比分析', '行业趋势分析', '战略建议'],
      dataDescription: '提供竞品数据、行业数据、市场数据文件。',
      steps: ['步骤1：收集和整理竞品数据', '步骤2：进行竞品对比分析', '步骤3：分析行业发展趋势', '步骤4：识别市场机会', '步骤5：生成竞品分析报告'],
      referenceAnswer: '最终报告应包含竞品分析、行业趋势、竞争优势和战略建议。'
    }
  },
  {
    id: '10',
    title: '商务数据分析全流程综合项目实战',
    description: '综合运用所有数据分析技能，完成完整的商务数据分析项目',
    skills: ['数据整合', '综合分析', '报告撰写', '业务决策'],
    scenario: '企业综合数据分析与决策支持场景',
    difficulty: '实战',
    hasPython: true,
    chapters: [
      {
        id: '10-1',
        title: '项目规划与需求分析',
        learningObjectives: ['理解业务需求', '制定分析计划', '确定分析框架', '规划项目进度'],
        prerequisites: ['数据分析基础', '业务理解'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习项目规划与需求分析方法。学完本章后，你将能够理解业务需求、制定分析计划、确定分析框架。'
          },
          {
            title: '知识点精讲',
            content: '需求分析：理解业务问题和分析目标。分析计划：制定数据收集、清洗、分析、报告的完整计划。分析框架：确定分析维度和方法。项目进度：制定时间表和里程碑。',
            tips: ['小提示：明确业务目标', '小提示：与业务方充分沟通', '小提示：制定详细计划'],
            code: '# 项目规划模板\nproject_plan = {\n    \'objective\': \'分析季度销售数据，找出增长机会\',\n    \'scope\': [\'销售数据分析\', \'用户行为分析\', \'竞品对比分析\'],\n    \'timeline\': {\n        \'week1\': \'数据收集与清洗\',\n        \'week2\': \'数据分析\',\n        \'week3\': \'报告撰写\',\n        \'week4\': \'汇报与反馈\'\n    },\n    \'deliverables\': [\'数据清洗报告\', \'分析报告\', \'可视化图表\', \'建议文档\']\n}\nprint("项目规划:", project_plan)',
            codeExplanation: ['定义项目目标', '确定范围', '制定时间表', '明确交付物']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要进行年度经营分析。问题：业务需求复杂，需要系统性分析。分析目标：制定完整的分析项目计划。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：与业务方沟通需求。步骤2：确定分析目标和范围。步骤3：制定分析框架。步骤4：规划项目进度。步骤5：明确交付物。',
            tips: ['小提示：需求要可量化', '小提示：明确成功标准', '小提示：预留缓冲时间']
          },
          {
            title: '技能总结',
            content: '1. 掌握需求分析方法。2. 学会制定分析计划。3. 能够确定分析框架。4. 理解项目管理。5. 学会规划项目进度。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '项目规划的核心是？',
            options: ['制定计划', '明确目标', '确定范围', '安排时间'],
            answer: '明确目标',
            explanation: '项目规划的核心是明确业务目标，所有其他计划都围绕目标展开。'
          },
          {
            type: 'judge',
            question: '项目计划不需要考虑风险。',
            answer: '错误',
            explanation: '项目计划需要识别潜在风险并制定应对措施。'
          },
          {
            type: 'code',
            question: '编写代码定义数据分析项目规划。',
            answer: 'plan = {\n    \'objective\': \'分析用户行为\',\n    \'scope\': [\'流量分析\', \'转化分析\'],\n    \'timeline\': {\'week1\': \'数据收集\', \'week2\': \'分析\'}\n}\nprint(plan)',
            explanation: '定义简单的项目规划。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'project_plan = {\n    \'objective\': \'分析季度销售数据，找出增长机会\',\n    \'scope\': [\'销售数据分析\', \'用户行为分析\'],\n    \'timeline\': {\n        \'week1\': \'数据收集与清洗\',\n        \'week2\': \'数据分析\',\n        \'week3\': \'报告撰写\',\n        \'week4\': \'汇报与反馈\'\n    },\n    \'deliverables\': [\'数据清洗报告\', \'分析报告\']\n}\nprint("项目规划:", project_plan)',
        exercise: '制定数据分析项目规划。'
      },
      {
        id: '10-2',
        title: '数据整合与清洗实战',
        learningObjectives: ['整合多源数据', '进行数据清洗', '处理复杂数据', '确保数据质量'],
        prerequisites: ['数据清洗基础', 'pandas基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将进行数据整合与清洗实战。学完本章后，你将能够整合多源数据、进行复杂数据清洗、确保数据质量。'
          },
          {
            title: '知识点精讲',
            content: '多源数据整合：整合来自不同系统的数据。复杂数据清洗：处理缺失值、异常值、格式问题。数据质量保证：制定数据质量标准、进行数据验证。数据文档：记录数据来源和处理过程。',
            tips: ['小提示：数据来源要可追溯', '小提示：清洗过程要可重复', '小提示：记录数据字典'],
            code: 'import pandas as pd\nimport numpy as np\n\n# 读取多源数据\nsales = pd.read_csv(\'/data/sales.csv\')\ncustomers = pd.read_csv(\'/data/customers.csv\')\nproducts = pd.read_csv(\'/data/products.csv\')\n\n# 数据清洗\n# 处理缺失值\nsales = sales.dropna(subset=[\'order_id\', \'amount\'])\n# 处理异常值\nsales = sales[sales[\'amount\'] > 0]\n# 统一日期格式\nsales[\'date\'] = pd.to_datetime(sales[\'date\'], errors=\'coerce\')\n\n# 数据整合\nmerged = pd.merge(sales, customers, on=\'customer_id\')\nmerged = pd.merge(merged, products, on=\'product_id\')\n\nprint(f"清洗后数据形状: {merged.shape}")',
            codeExplanation: ['读取多源数据', '处理缺失值', '处理异常值', '统一日期格式', '整合数据']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要整合多个系统的数据进行分析。问题：数据格式不一致、存在缺失值和异常值。分析目标：整合并清洗数据，确保数据质量。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：收集多源数据。步骤2：检查数据质量。步骤3：处理缺失值。步骤4：处理异常值。步骤5：统一格式。步骤6：整合数据。',
            tips: ['小提示：使用validate()检查数据类型', '小提示：可视化检查异常值', '小提示：保存清洗日志']
          },
          {
            title: '技能总结',
            content: '1. 掌握多源数据整合方法。2. 学会处理复杂数据清洗。3. 能够确保数据质量。4. 理解数据文档重要性。5. 学会记录数据处理过程。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '数据整合的核心是？',
            options: ['合并数据', '统一格式', '确保一致性', '增加数据量'],
            answer: '确保一致性',
            explanation: '数据整合的核心是确保不同来源数据的一致性，包括字段含义、格式、单位等。'
          },
          {
            type: 'judge',
            question: '数据清洗只需要删除缺失值。',
            answer: '错误',
            explanation: '数据清洗包括处理缺失值、异常值、格式统一、重复数据处理等多个方面。'
          },
          {
            type: 'code',
            question: '编写代码整合销售、客户、产品数据。',
            answer: 'import pandas as pd\nsales = pd.read_csv(\'sales.csv\')\ncustomers = pd.read_csv(\'customers.csv\')\nproducts = pd.read_csv(\'products.csv\')\nmerged = pd.merge(sales, customers, on=\'customer_id\')\nmerged = pd.merge(merged, products, on=\'product_id\')',
            explanation: '整合多源数据。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\nsales = pd.read_csv(\'/data/sales.csv\')\ncustomers = pd.read_csv(\'/data/customers.csv\')\n\nsales = sales.dropna(subset=[\'order_id\'])\nsales[\'amount\'] = sales[\'amount\'].apply(lambda x: max(0, x))\n\nmerged = pd.merge(sales, customers, on=\'customer_id\')\nprint(f"整合后数据: {merged.shape}")',
        exercise: '整合多源数据，进行数据清洗。'
      },
      {
        id: '10-3',
        title: '综合分析与洞察提炼',
        learningObjectives: ['进行多维度分析', '挖掘数据洞察', '验证分析假设', '提炼业务建议'],
        prerequisites: ['数据分析基础', '业务理解'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习综合分析与洞察提炼方法。学完本章后，你将能够进行多维度分析、挖掘数据洞察、提炼业务建议。'
          },
          {
            title: '知识点精讲',
            content: '多维度分析：从不同角度分析数据。数据洞察：发现数据背后的业务规律。假设验证：使用数据验证业务假设。建议提炼：将洞察转化为可执行的业务建议。',
            tips: ['小提示：多角度切入分析', '小提示：数据要支持结论', '小提示：建议要具体可行'],
            code: 'import pandas as pd\n\n# 多维度分析\ndf = pd.read_csv(\'/data/merged_data.csv\')\n\n# 按区域分析\nregion_analysis = df.groupby(\'region\').agg({\n    \'amount\': \'sum\',\n    \'order_id\': \'nunique\',\n    \'customer_id\': \'nunique\'\n})\nregion_analysis[\'avg_order_value\'] = region_analysis[\'amount\'] / region_analysis[\'order_id\']\n\n# 按时间分析\nmonthly = df.resample(\'M\', on=\'date\')[\'amount\'].sum()\n\n# 洞察总结\ninsights = [\n    f"销售额最高的区域: {region_analysis[\'amount\'].idxmax()}",\n    f"月度环比增长: {(monthly.pct_change().iloc[-1] * 100):.2f}%"\n]\nprint("分析洞察:", insights)',
            codeExplanation: ['按区域分析', '按时间分析', '计算平均订单价值', '总结洞察']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要从整合的数据中发现业务洞察。问题：数据量大，难以发现有价值的信息。分析目标：通过多维度分析发现业务洞察，提出改进建议。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：确定分析维度。步骤2：进行多维度分析。步骤3：挖掘数据洞察。步骤4：验证分析假设。步骤5：提炼业务建议。',
            tips: ['小提示：对比分析发现差异', '小提示：关注异常数据', '小提示：数据要支持业务决策']
          },
          {
            title: '技能总结',
            content: '1. 掌握多维度分析方法。2. 学会挖掘数据洞察。3. 能够验证分析假设。4. 理解洞察提炼过程。5. 学会提出业务建议。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '数据分析的核心价值是？',
            options: ['处理数据', '生成报告', '发现洞察', '展示能力'],
            answer: '发现洞察',
            explanation: '数据分析的核心价值是通过分析数据发现业务洞察，支持决策。'
          },
          {
            type: 'judge',
            question: '洞察必须有数据支持。',
            answer: '正确',
            explanation: '任何业务洞察都必须有数据支持，不能凭空猜测。'
          },
          {
            type: 'code',
            question: '编写代码进行多维度销售分析。',
            answer: 'import pandas as pd\ndf = pd.read_csv(\'sales.csv\')\nregion = df.groupby(\'region\')[\'amount\'].sum()\nmonthly = df.resample(\'M\', on=\'date\')[\'amount\'].sum()\nprint(region)\nprint(monthly)',
            explanation: '按区域和时间维度分析销售数据。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'import pandas as pd\n\ndf = pd.DataFrame({\n    \'region\': [\'A\', \'A\', \'B\', \'B\'],\n    \'amount\': [100, 150, 120, 80],\n    \'date\': [\'2023-01-01\', \'2023-01-02\', \'2023-01-01\', \'2023-01-02\']\n})\ndf[\'date\'] = pd.to_datetime(df[\'date\'])\nregion_analysis = df.groupby(\'region\')[\'amount\'].sum()\nprint("区域销售分析:", region_analysis)',
        exercise: '进行多维度分析，挖掘数据洞察。'
      },
      {
        id: '10-4',
        title: '报告撰写与决策支持',
        learningObjectives: ['撰写专业报告', '创建可视化图表', '进行汇报展示', '支持业务决策'],
        prerequisites: ['分析能力', '可视化基础'],
        sections: [
          {
            title: '学习目标',
            content: '本章将学习报告撰写与决策支持方法。学完本章后，你将能够撰写专业报告、创建可视化图表、进行汇报展示。'
          },
          {
            title: '知识点精讲',
            content: '报告结构：摘要、介绍、分析方法、分析结果、洞察、建议、附录。可视化：选择合适的图表类型、设计清晰的图表。汇报技巧：突出重点、讲故事、简洁明了。决策支持：提供数据驱动的决策建议。',
            tips: ['小提示：报告要有逻辑结构', '小提示：图表要简洁清晰', '小提示：汇报要突出重点'],
            code: '# 报告结构模板\nreport_structure = {\n    \'executive_summary\': \'30秒摘要：核心发现和建议\',\n    \'introduction\': \'业务背景和分析目标\',\n    \'methodology\': \'数据来源和分析方法\',\n    \'findings\': [\'发现1\', \'发现2\', \'发现3\'],\n    \'insights\': [\'洞察1\', \'洞察2\'],\n    \'recommendations\': [\'建议1\', \'建议2\'],\n    \'appendix\': \'数据表格和补充材料\'\n}\nprint("报告结构:", report_structure)',
            codeExplanation: ['定义报告结构', '包含摘要、介绍、方法、发现、洞察、建议、附录']
          },
          {
            title: '商务场景案例',
            content: '业务背景：某公司需要向管理层汇报分析结果。问题：需要将复杂的分析结果转化为清晰的报告。分析目标：撰写专业报告，支持管理层决策。'
          },
          {
            title: '实操步骤教学',
            content: '步骤1：确定报告目标受众。步骤2：规划报告结构。步骤3：撰写报告内容。步骤4：创建可视化图表。步骤5：准备汇报材料。',
            tips: ['小提示：考虑受众的知识水平', '小提示：使用行动导向的语言', '小提示：准备Q&A材料']
          },
          {
            title: '技能总结',
            content: '1. 掌握报告撰写方法。2. 学会创建专业图表。3. 能够进行汇报展示。4. 理解决策支持过程。5. 学会将分析转化为行动。'
          }
        ],
        practiceQuestions: [
          {
            type: 'choice',
            question: '报告的核心是？',
            options: ['数据展示', '分析方法', '洞察和建议', '美观格式'],
            answer: '洞察和建议',
            explanation: '报告的核心是通过分析得出的洞察和基于洞察提出的业务建议。'
          },
          {
            type: 'judge',
            question: '报告越长越好。',
            answer: '错误',
            explanation: '好的报告应该简洁明了，突出重点，而不是越长越好。'
          },
          {
            type: 'code',
            question: '编写代码定义报告结构。',
            answer: 'report = {\n    \'summary\': \'核心摘要\',\n    \'findings\': [\'发现1\', \'发现2\'],\n    \'recommendations\': [\'建议1\']\n}\nprint(report)',
            explanation: '定义简单的报告结构。'
          }
        ],
        hasPractice: true,
        hasExercise: true,
        practiceCode: 'report_structure = {\n    \'executive_summary\': \'30秒摘要：核心发现和建议\',\n    \'introduction\': \'业务背景和分析目标\',\n    \'methodology\': \'数据来源和分析方法\',\n    \'findings\': [\'发现1\', \'发现2\', \'发现3\'],\n    \'insights\': [\'洞察1\', \'洞察2\'],\n    \'recommendations\': [\'建议1\', \'建议2\']\n}\nprint("报告结构:", report_structure)',
        exercise: '撰写数据分析报告，包含洞察和建议。'
      }
    ],
    finalProject: {
      title: '商务数据分析综合项目',
      description: '综合运用所有数据分析技能，完成完整的商务数据分析项目。',
      requirements: ['项目规划', '数据整合清洗', '综合分析', '报告撰写'],
      dataDescription: '提供多维度业务数据文件，包含销售、用户、产品等数据。',
      steps: ['步骤1：需求分析和项目规划', '步骤2：数据收集和整合', '步骤3：数据清洗和质量保证', '步骤4：多维度分析和洞察挖掘', '步骤5：报告撰写和汇报展示'],
      referenceAnswer: '最终交付物应包含项目计划、数据清洗报告、分析报告、可视化图表和业务建议。'
    }
  }
];

export function getCourseById(id: string): Course | undefined {
  return courses.find(course => course.id === id);
}