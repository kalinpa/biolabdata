import PageSchema from '@/components/PageSchema';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const seo = await getTranslations({ locale, namespace: 'seo' });
  return pageMetadata({
    locale,
    path: '/terms',
    title: locale === 'bg' ? 'Условия за ползване' : 'Terms of Service',
    description: seo('terms'),
  });
}

export default function TermsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const isBg = locale === 'bg';

  return (
    <>
      <PageSchema locale={locale} page="terms" />
    <PageHeader title={isBg ? 'Условия за ползване' : 'Terms of Service'} />
    <section className="py-16">
      <div className="container-custom">
        <div className="max-w-3xl prose prose-neutral prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary-600">
          <p className="text-sm text-neutral-500">{isBg ? 'Последна актуализация: Декември 2024' : 'Last updated: December 2024'}</p>

          {isBg ? (
            <>
              <h2>1. Общи положения</h2>
              <p>Тези условия за ползване уреждат отношенията между BioLabData ("Доставчик") и клиентите ("Клиент"), които използват нашите услуги за статистически анализ и консултации.</p>

              <h2>2. Описание на услугите</h2>
              <p>BioLabData предоставя следните услуги:</p>
              <ul>
                <li>Статистически анализ на данни</li>
                <li>Консултации за научни изследвания</li>
                <li>Подготовка на статистически доклади</li>
                <li>Помощ при подготовка на публикации</li>
              </ul>

              <h2>3. Поръчка и изпълнение</h2>
              <p>3.1. Поръчката се счита за приета след писмено потвърждение от наша страна.</p>
              <p>3.2. Сроковете за изпълнение се договарят индивидуално за всеки проект.</p>
              <p>3.3. Стандартният срок за изпълнение е 5-10 работни дни, освен ако не е договорено друго.</p>

              <h2>4. Цени и плащане</h2>
              <p>4.1. Цените се определят индивидуално след преглед на данните и изискванията.</p>
              <p>4.2. Плащането се извършва по банков път или чрез друг договорен метод.</p>
              <p>4.3. За проекти над определена стойност може да се изисква авансово плащане.</p>

              <h2>5. Права и задължения на клиента</h2>
              <p>Клиентът се задължава:</p>
              <ul>
                <li>Да предостави точни и пълни данни</li>
                <li>Да има права за използване на предоставените данни</li>
                <li>Да заплати договорената цена в срок</li>
                <li>Да спазва поверителността на комуникацията</li>
              </ul>

              <h2>6. Права и задължения на доставчика</h2>
              <p>BioLabData се задължава:</p>
              <ul>
                <li>Да извърши анализа професионално и в срок</li>
                <li>Да пази поверителността на данните на клиента</li>
                <li>Да предостави резултатите в договорения формат</li>
                <li>Да извърши разумни корекции при необходимост</li>
              </ul>

              <h2>7. Поверителност на данните</h2>
              <p>7.1. Всички данни, предоставени от клиента, се третират като поверителни.</p>
              <p>7.2. Данните се използват само за целите на договорения анализ.</p>
              <p>7.3. След приключване на проекта данните се изтриват или връщат на клиента.</p>

              <h2>8. Интелектуална собственост</h2>
              <p>8.1. Клиентът запазва всички права върху предоставените данни.</p>
              <p>8.2. След пълно плащане клиентът получава пълни права върху изготвените анализи и доклади.</p>

              <h2>9. Ограничение на отговорността</h2>
              <p>9.1. BioLabData не носи отговорност за решения, взети на база на предоставените анализи.</p>
              <p>9.2. Максималната отговорност е ограничена до стойността на платената услуга.</p>

              <h2>10. Ревизии и корекции</h2>
              <p>10.1. Включваме безплатни ревизии при забележки от научен ръководител или рецензенти.</p>
              <p>10.2. Съществени промени в обхвата на проекта може да изискват допълнително заплащане.</p>

              <h2>11. Прекратяване</h2>
              <p>11.1. Всяка страна може да прекрати сътрудничеството с писмено предизвестие.</p>
              <p>11.2. При прекратяване се заплаща извършената до момента работа.</p>

              <h2>12. Приложимо право</h2>
              <p>Тези условия се уреждат от законодателството на Република България.</p>

              <h2>13. Контакт</h2>
              <p>За въпроси относно тези условия:</p>
              <ul>
                <li>Email: contact@biolabdata.com</li>
              </ul>
            </>
          ) : (
            <>
              <h2>1. General Provisions</h2>
              <p>These terms of service govern the relationship between BioLabData ("Provider") and clients ("Client") who use our statistical analysis and consulting services.</p>

              <h2>2. Description of Services</h2>
              <p>BioLabData provides the following services:</p>
              <ul>
                <li>Statistical data analysis</li>
                <li>Scientific research consulting</li>
                <li>Preparation of statistical reports</li>
                <li>Assistance with publication preparation</li>
              </ul>

              <h2>3. Orders and Execution</h2>
              <p>3.1. An order is considered accepted after written confirmation from us.</p>
              <p>3.2. Execution timelines are negotiated individually for each project.</p>
              <p>3.3. Standard execution time is 5-10 business days unless otherwise agreed.</p>

              <h2>4. Prices and Payment</h2>
              <p>4.1. Prices are determined individually after reviewing data and requirements.</p>
              <p>4.2. Payment is made by bank transfer or other agreed method.</p>
              <p>4.3. Projects above a certain value may require advance payment.</p>

              <h2>5. Client Rights and Obligations</h2>
              <p>The Client agrees to:</p>
              <ul>
                <li>Provide accurate and complete data</li>
                <li>Have rights to use the provided data</li>
                <li>Pay the agreed price on time</li>
                <li>Maintain confidentiality of communication</li>
              </ul>

              <h2>6. Provider Rights and Obligations</h2>
              <p>BioLabData agrees to:</p>
              <ul>
                <li>Perform analysis professionally and on time</li>
                <li>Maintain confidentiality of client data</li>
                <li>Deliver results in the agreed format</li>
                <li>Make reasonable corrections when necessary</li>
              </ul>

              <h2>7. Data Confidentiality</h2>
              <p>7.1. All data provided by the client is treated as confidential.</p>
              <p>7.2. Data is used only for the purposes of the agreed analysis.</p>
              <p>7.3. After project completion, data is deleted or returned to the client.</p>

              <h2>8. Intellectual Property</h2>
              <p>8.1. The Client retains all rights to the provided data.</p>
              <p>8.2. After full payment, the Client receives full rights to the prepared analyses and reports.</p>

              <h2>9. Limitation of Liability</h2>
              <p>9.1. BioLabData is not responsible for decisions made based on provided analyses.</p>
              <p>9.2. Maximum liability is limited to the value of the paid service.</p>

              <h2>10. Revisions and Corrections</h2>
              <p>10.1. We include free revisions for comments from supervisors or reviewers.</p>
              <p>10.2. Significant changes in project scope may require additional payment.</p>

              <h2>11. Termination</h2>
              <p>11.1. Either party may terminate cooperation with written notice.</p>
              <p>11.2. Upon termination, work completed to date is paid for.</p>

              <h2>12. Applicable Law</h2>
              <p>These terms are governed by the laws of the Republic of Bulgaria.</p>

              <h2>13. Contact</h2>
              <p>For questions about these terms:</p>
              <ul>
                <li>Email: contact@biolabdata.com</li>
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
    </>
  );
}
