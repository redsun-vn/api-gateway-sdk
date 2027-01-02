export declare namespace IFinancialReport {
    interface IDateRangeQuery {
        shop_id: number;
        branch_id?: number;
        startDate: string;
        endDate: string;
        currency?: string;
        partner_uuid?: string;
    }
    interface IProfitLossReport {
        revenue: IRevenueSection;
        costOfGoodsSold: ICostSection;
        grossProfit: IProfitMetric;
        operatingExpenses: IOperatingExpensesSection;
        netProfit: IProfitMetric;
        period: IPeriodInfo;
        isPayrollHidden?: boolean;
    }
    interface IRevenueSection {
        total: number;
        salesRevenue: number;
        otherRevenue: number;
        breakdown: ILineItem[];
    }
    interface ICostSection {
        total: number;
        materials: number | null;
        directLabor: number | null;
        breakdown: ILineItem[];
    }
    interface IProfitMetric {
        amount: number;
        marginPercentage: number;
        changeFromPrevious?: number;
    }
    interface IOperatingExpensesSection {
        total: number;
        salesExpenses: number | null;
        adminExpenses: number | null;
        financialExpenses: number | null;
        breakdown: ILineItem[];
    }
    interface ICashFlowReport {
        operatingActivities: ICashFlowSection;
        investingActivities: ICashFlowSection;
        financingActivities: ICashFlowSection;
        unclassifiedActivities?: ICashFlowSection;
        netCashChange: number;
        cashIn?: number;
        cashOut?: number;
        openingBalance: number | null;
        closingBalance: number | null;
        noBalanceReason?: 'books_off' | 'before_books' | 'no_fund' | 'partner';
        transferredBalance?: number;
        otherBalanceChange?: number;
        period: IPeriodInfo;
        isPayrollHidden?: boolean;
    }
    interface ICashFlowSection {
        total: number;
        cashIn?: number;
        cashOut?: number;
        items: ILineItem[];
    }
    interface ILineItem {
        name: string;
        amount: number;
        categoryId?: number;
        percentage?: number;
        cashFlowLine?: string | null;
        cashFlowLineName?: string | null;
        classifiedByDefault?: boolean;
        isHidden?: boolean;
    }
    interface IPeriodInfo {
        startDate: string;
        endDate: string;
        description: string;
    }
    interface IReceivableReport {
        totalReceivable: number;
        byAging: IAgingAnalysis;
        topDebtors: IDebtorInfo[];
        averageDso: number;
        period: IPeriodInfo;
    }
    interface IPayableReport {
        totalPayable: number;
        awaitingInvoice?: number;
        byAging: IAgingAnalysis;
        byCategory: ICategoryBreakdown[];
        averageDpo: number;
        upcomingPayments: IUpcomingPayment[];
        period: IPeriodInfo;
    }
    interface IAgingAnalysis {
        current: IAgingBucket;
        days31To60: IAgingBucket;
        days61To90: IAgingBucket;
        over90: IAgingBucket;
    }
    interface IAgingBucket {
        amount: number;
        count: number;
        percentage: number;
    }
    interface IDebtorInfo {
        partnerUuid: string;
        partnerName: string;
        amount: number;
        daysOverdue: number;
        status: string;
    }
    interface ICategoryBreakdown {
        categoryName: string;
        amount: number;
        percentage: number;
    }
    interface IUpcomingPayment {
        dueDate: string;
        rangeLabel: string;
        totalAmount: number;
        items: IPaymentItem[];
    }
    interface IPaymentItem {
        name: string;
        amount: number;
        partnerName?: string;
    }
    interface IProfitabilityRatios {
        grossProfitMargin: IRatio;
        netProfitMargin: IRatio;
        roa: IRatio;
        roe: IRatio;
        isPayrollHidden?: boolean;
    }
    interface ILiquidityRatios {
        currentRatio: IRatio;
        quickRatio: IRatio;
        inventoryTurnover: IRatio;
        daysSalesOutstanding: IRatio;
        daysPayableOutstanding: IRatio;
    }
    interface IRatio {
        value: number | null;
        changeFromPrevious?: number;
        status?: string;
        unit?: string;
    }
    interface IFinancialSummary {
        totalRevenue: number;
        grossProfit: number;
        netProfit: number;
        availableCash: number | null;
        totalReceivable: number;
        totalPayable: number;
        averageDso: number;
        averageDpo: number;
        period: IPeriodInfo;
        isPayrollHidden?: boolean;
    }
}
