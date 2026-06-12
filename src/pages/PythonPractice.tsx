import { useParams } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import PythonEditor from '../components/PythonEditor';
import Layout from '../components/Layout';
import { useGoBack } from '../hooks/useGoBack';

const codeTemplates: Record<string, string> = {
  '1': `# 电商用户行为数据分析练习

# 模拟电商用户行为数据
data = {
    'user_id': [1, 2, 3, 4, 5, 1, 2, 3, 4, 5],
    'behavior': ['浏览', '浏览', '收藏', '加购', '购买', '收藏', '加购', '购买', '浏览', '浏览'],
    'timestamp': ['2024-01-01 10:00', '2024-01-01 10:15', '2024-01-01 10:30', '2024-01-01 10:45', '2024-01-01 11:00', '2024-01-01 11:15', '2024-01-01 11:30', '2024-01-01 11:45', '2024-01-01 12:00', '2024-01-01 12:15']
}

print("用户行为数据：")
print("-" * 60)
for i in range(len(data['user_id'])):
    print(f"用户 {data['user_id'][i]}: {data['behavior'][i]} - {data['timestamp'][i]}")

print("\\n" + "-" * 60)

# 统计行为类型
behavior_count = {}
for b in data['behavior']:
    if b not in behavior_count:
        behavior_count[b] = 1
    else:
        behavior_count[b] += 1

print("行为统计：")
for behavior, count in behavior_count.items():
    print(f"{behavior}: {count} 次")
`,
  '2': `# 零售门店销售数据分析练习

# 模拟零售销售数据
data = {
    'store': ['北京店', '上海店', '广州店', '深圳店', '北京店', '上海店'],
    'sales': [12000, 15000, 16000, 18000, 11000, 16000],
    'date': ['2024-01-01', '2024-01-01', '2024-01-01', '2024-01-01', '2024-01-02', '2024-01-02']
}

print("销售数据：")
print("-" * 70)
for i in range(len(data['store'])):
    print(f"{data['store'][i]} - {data['date'][i]}: 销售额 {data['sales'][i]} 元")

print("\\n" + "-" * 70)

# 按门店统计总销售额
store_sales = {}
for i in range(len(data['store'])):
    store = data['store'][i]
    sales = data['sales'][i]
    if store in store_sales:
        store_sales[store] += sales
    else:
        store_sales[store] = sales

print("按门店统计总销售额：")
for store, total in store_sales.items():
    print(f"{store}: 总销售额 {total} 元")
`,
  '3': `# 餐饮连锁门店经营分析练习

# 模拟餐饮经营数据
data = {
    'store': ['店A', '店B', '店C', '店D'],
    'revenue': [50000, 65000, 48000, 72000],
    'customers': [500, 620, 450, 680],
    'tables': [10, 12, 9, 14]
}

print("餐饮经营数据：")
print("-" * 80)
for i in range(len(data['store'])):
    store = data['store'][i]
    revenue = data['revenue'][i]
    customers = data['customers'][i]
    avg_ticket = round(revenue / customers, 2)
    print(f"{store}: 营收 {revenue} 元, 客数 {customers}, 客单价 {avg_ticket} 元")
`,
  '4': `# 企业营收数据分析练习

# 模拟企业营收数据
months = ['1月', '2月', '3月', '4月', '5月', '6月']
revenue = [100000, 120000, 115000, 130000, 145000, 160000]

print("企业营收数据：")
print("-" * 60)
for i in range(len(months)):
    print(f"{months[i]}: {revenue[i]} 元")

print("\\n" + "-" * 60)

total = sum(revenue)
avg = sum(revenue) / len(revenue)
print(f"总营收: {total} 元")
print(f"平均月营收: {int(avg)} 元")
`,
  '5': `# 用户画像与分层分析练习

# 模拟用户数据
data = {
    'user_id': [1, 2, 3, 4, 5, 6, 7, 8],
    'recency': [5, 15, 30, 60, 10, 25, 45, 3],
    'frequency': [10, 5, 2, 1, 8, 3, 1, 15],
    'monetary': [5000, 2000, 800, 300, 3500, 1200, 400, 8000]
}

print("用户数据：")
print("-" * 70)
for i in range(len(data['user_id'])):
    print(f"用户 {data['user_id'][i]}: 近购 {data['recency'][i]} 天前, 购买 {data['frequency'][i]} 次, 消费 {data['monetary'][i]} 元")

print("\\n" + "-" * 70)

avg = sum(data['monetary']) / len(data['monetary'])
print(f"平均消费金额: {int(avg)} 元")
`,
  '6': `# 市场营销推广效果分析练习

# 模拟营销渠道数据
data = {
    'channel': ['微信', '抖音', '微博', '小红书', '百度'],
    'impressions': [100000, 150000, 80000, 120000, 60000],
    'clicks': [5000, 7500, 3200, 6000, 2400],
    'conversions': [500, 600, 280, 480, 200],
    'cost': [10000, 15000, 8000, 12000, 6000]
}

print("营销渠道效果数据：")
print("-" * 90)
for i in range(len(data['channel'])):
    channel = data['channel'][i]
    imp = data['impressions'][i]
    clicks = data['clicks'][i]
    conv = data['conversions'][i]
    cost = data['cost'][i]
    ctr = round(clicks / imp * 100, 2)
    cvr = round(conv / clicks * 100, 2)
    roi = round((conv * 100 - cost) / cost * 100, 2)
    print(f"{channel}: CTR {ctr}%, CVR {cvr}%, ROI {roi}%")
`,
  '7': `# 竞品数据简析练习

# 模拟竞品对比数据
data = {
    'competitor': ['我们', '竞品A', '竞品B', '竞品C'],
    'users': [1000000, 1500000, 800000, 600000],
    'growth': [15.0, 12.0, 18.0, 20.0],
    'market_share': [30.0, 35.0, 20.0, 15.0]
}

print("竞品对比数据：")
print("-" * 80)
for i in range(len(data['competitor'])):
    comp = data['competitor'][i]
    users = data['users'][i]
    growth = data['growth'][i]
    share = data['market_share'][i]
    print(f"{comp}: 用户数 {users} 人, 增长率 {growth}%, 市场份额 {share}%")
`,
  '8': `# 数据可视化看板搭建练习

# 模拟看板数据
dates = ['1月', '2月', '3月', '4月', '5月', '6月']
sales = [10000, 15000, 12000, 18000, 22000, 25000]
orders = [50, 80, 60, 90, 110, 130]
visitors = [500, 700, 600, 900, 1100, 1300]

print("业务数据概览：")
print("-" * 70)
for i in range(len(dates)):
    print(f"{dates[i]}: 销售额 {sales[i]} 元, 订单 {orders[i]} 单, 访客 {visitors[i]} 人")

print("\\n" + "-" * 70)

print("\\n统计摘要：")
print(f"总销售额: {sum(sales)} 元")
print(f"总订单数: {sum(orders)} 单")
print(f"总访客数: {sum(visitors)} 人")
`,
  '9': `# 行业数据对比分析练习

# 模拟行业对比数据
data = {
    'industry': ['电商', '零售', '餐饮', '教育', '金融'],
    'market_size': [120000, 80000, 45000, 30000, 200000],
    'growth_rate': [25.0, 12.0, 18.0, 22.0, 15.0],
    'avg_price': [150, 80, 45, 200, 500]
}

print("行业数据对比：")
print("-" * 80)
for i in range(len(data['industry'])):
    industry = data['industry'][i]
    size = data['market_size'][i]
    growth = data['growth_rate'][i]
    price = data['avg_price'][i]
    print(f"{industry}: 市场规模 {size}亿, 增长率 {growth}%, 平均价格 {price}元")

print("\\n" + "-" * 80)

# 计算各行业市场规模占比
total = sum(data['market_size'])
print("\\n市场份额分析：")
for i in range(len(data['industry'])):
    share = round(data['market_size'][i] / total * 100, 2)
    print(f"{data['industry'][i]}: {share}%")
`,
  '10': `# 综合实战项目-电商大促复盘分析

# 模拟大促活动数据
dates = ['11.1', '11.2', '11.3', '11.4', '11.5', '11.6', '11.7']
sales = [100000, 150000, 120000, 180000, 200000, 250000, 300000]
orders = [1000, 1500, 1200, 1800, 2000, 2500, 3000]
visitors = [10000, 15000, 12000, 18000, 20000, 25000, 30000]

print("大促活动数据：")
print("-" * 80)
for i in range(len(dates)):
    date = dates[i]
    s = sales[i]
    o = orders[i]
    v = visitors[i]
    avg_ticket = round(s / o, 2)
    conv_rate = round(o / v * 100, 2)
    print(f"{date}: 销售额 {s}, 订单 {o}, 访客 {v}, 客单价 {avg_ticket}, 转化率 {conv_rate}%")

print("\\n" + "-" * 80)

print("\\n汇总统计：")
print(f"总销售额: {sum(sales)} 元")
print(f"总订单数: {sum(orders)} 单")
print(f"总访客数: {sum(visitors)} 人")
print(f"平均客单价: {int(sum(sales)/sum(orders))} 元")
`,
};

export default function PythonPractice() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourseById(courseId) : undefined;
  const { goBack } = useGoBack(course ? `/course/${course.id}` : '/courses');

  const initialCode = courseId ? codeTemplates[courseId] || codeTemplates['1'] : codeTemplates['1'];

  return (
    <Layout>
      {/* 顶部信息 */}
      <div
        style={{
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <button
          onClick={goBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '13px',
            color: 'var(--text-tertiary)',
            textDecoration: 'none',
            marginBottom: '10px',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
          {course ? `${course.title} - Python 实操` : 'Python 练习'}
        </h1>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          在线代码编辑器，编写和运行 Python 代码
        </p>
      </div>

      {/* Python 编辑器 */}
      <div style={{ minHeight: '600px' }}>
        <PythonEditor initialCode={initialCode} />
      </div>
    </Layout>
  );
}
