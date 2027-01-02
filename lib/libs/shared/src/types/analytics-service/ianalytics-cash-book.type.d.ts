import { ISearchOptions } from '../common.type';
import { IAnalyticsPage, IAnalyticsPeriod } from './ianalytics-common.type';
export declare namespace IAnalyticsCashBook {
    interface ISearch extends ISearchOptions {
        seesPayroll: boolean;
    }
    interface ICashBookItem extends IAnalyticsPeriod {
        type: string;
        branch_id?: number | string;
        category_card_id?: number | string;
        payment_method_id?: number | string;
        staff_id?: number | string;
        partner_id?: number | string;
        target?: string;
        totalAmount: number;
    }
    interface ICashBookPage extends IAnalyticsPage<ICashBookItem> {
        isPayrollHidden?: boolean;
    }
}
