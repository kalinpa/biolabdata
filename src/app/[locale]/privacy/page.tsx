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
    path: '/privacy',
    title: locale === 'bg' ? 'Политика за поверителност' : 'Privacy Policy',
    description: seo('privacy'),
  });
}

export default function PrivacyPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const isBg = locale === 'bg';

  return (
    <>
      <PageSchema locale={locale} page="privacy" />
    <PageHeader title={isBg ? 'Политика за поверителност' : 'Privacy Policy'} />
    <section className="py-16">
      <div className="container-custom">
        <div className="max-w-3xl prose prose-neutral prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary-600">
          <p className="text-sm text-neutral-500">{isBg ? 'Последна актуализация: Декември 2024' : 'Last updated: December 2024'}</p>

          {isBg ? (
            <>
              <h2>1. Въведение</h2>
              <p>BioLabData ("ние", "нас", "нашият") се ангажира да защитава вашата поверителност. Тази политика обяснява как събираме, използваме и защитаваме вашите лични данни в съответствие с Общия регламент за защита на данните (GDPR).</p>

              <h2>2. Какви данни събираме</h2>
              <p>Събираме следните видове лични данни:</p>
              <ul>
                <li><strong>Данни за контакт:</strong> име, имейл адрес, телефонен номер</li>
                <li><strong>Професионална информация:</strong> университет/организация, област на изследване</li>
                <li><strong>Данни от комуникация:</strong> съобщения, изпратени чрез контактната форма</li>
                <li><strong>Технически данни:</strong> IP адрес, тип браузър, информация за устройството (чрез бисквитки)</li>
              </ul>

              <h2>3. Как използваме вашите данни</h2>
              <p>Използваме вашите данни за:</p>
              <ul>
                <li>Обработка на запитвания и предоставяне на услуги</li>
                <li>Комуникация относно вашите проекти</li>
                <li>Подобряване на нашите услуги</li>
                <li>Изпълнение на законови задължения</li>
              </ul>

              <h2>4. Правно основание за обработка</h2>
              <p>Обработваме вашите данни на следните правни основания:</p>
              <ul>
                <li><strong>Съгласие:</strong> когато изпращате запитване чрез нашата форма</li>
                <li><strong>Договорни задължения:</strong> за изпълнение на поръчани услуги</li>
                <li><strong>Легитимен интерес:</strong> за подобряване на услугите ни</li>
              </ul>

              <h2>5. Вашите права</h2>
              <p>Съгласно GDPR имате право на:</p>
              <ul>
                <li><strong>Достъп:</strong> да получите копие от вашите лични данни</li>
                <li><strong>Коригиране:</strong> да поправите неточни данни</li>
                <li><strong>Изтриване:</strong> да поискате изтриване на данните ("правото да бъдеш забравен")</li>
                <li><strong>Ограничаване:</strong> да ограничите обработката на данните</li>
                <li><strong>Преносимост:</strong> да получите данните си в структуриран формат</li>
                <li><strong>Възражение:</strong> да възразите срещу обработката</li>
              </ul>

              <h2>6. Съхранение на данни</h2>
              <p>Съхраняваме вашите данни само докато е необходимо за целите, за които са събрани, или докато имаме законово задължение да ги пазим.</p>

              <h2>7. Сигурност на данните</h2>
              <p>Прилагаме технически и организационни мерки за защита на вашите данни, включително криптиране и сигурни сървъри.</p>

              <h2>8. Бисквитки</h2>
              <p>Използваме Google Analytics с Google Consent Mode за анализ на трафика. Бисквитките на Google Analytics (напр. _ga) се запазват само след като ги приемете в банера за бисквитки. Докато не сте ги приели или ако откажете, Google Analytics не запазва бисквитки и получава само анонимни сигнали без бисквитки (напр. че страницата е посетена). Можете да промените избора си по всяко време чрез „Настройки за бисквитки“ в долната част на сайта. Сайтът пази избора ви в браузъра (localStorage), без бисквитка.</p>

              <h2>9. Контакт</h2>
              <p>За въпроси относно вашите лични данни, свържете се с нас:</p>
              <ul>
                <li>Email: contact@biolabdata.com</li>
              </ul>

              <h2>10. Промени в политиката</h2>
              <p>Можем да актуализираме тази политика периодично. Промените ще бъдат публикувани на тази страница.</p>
            </>
          ) : (
            <>
              <h2>1. Introduction</h2>
              <p>BioLabData ("we", "us", "our") is committed to protecting your privacy. This policy explains how we collect, use, and protect your personal data in accordance with the General Data Protection Regulation (GDPR).</p>

              <h2>2. What Data We Collect</h2>
              <p>We collect the following types of personal data:</p>
              <ul>
                <li><strong>Contact information:</strong> name, email address, phone number</li>
                <li><strong>Professional information:</strong> university/organization, research area</li>
                <li><strong>Communication data:</strong> messages sent through the contact form</li>
                <li><strong>Technical data:</strong> IP address, browser type, device information (via cookies)</li>
              </ul>

              <h2>3. How We Use Your Data</h2>
              <p>We use your data to:</p>
              <ul>
                <li>Process inquiries and provide services</li>
                <li>Communicate about your projects</li>
                <li>Improve our services</li>
                <li>Fulfill legal obligations</li>
              </ul>

              <h2>4. Legal Basis for Processing</h2>
              <p>We process your data on the following legal grounds:</p>
              <ul>
                <li><strong>Consent:</strong> when you submit an inquiry through our form</li>
                <li><strong>Contractual obligations:</strong> to fulfill ordered services</li>
                <li><strong>Legitimate interest:</strong> to improve our services</li>
              </ul>

              <h2>5. Your Rights</h2>
              <p>Under GDPR, you have the right to:</p>
              <ul>
                <li><strong>Access:</strong> obtain a copy of your personal data</li>
                <li><strong>Rectification:</strong> correct inaccurate data</li>
                <li><strong>Erasure:</strong> request deletion of data ("right to be forgotten")</li>
                <li><strong>Restriction:</strong> limit the processing of your data</li>
                <li><strong>Portability:</strong> receive your data in a structured format</li>
                <li><strong>Objection:</strong> object to data processing</li>
              </ul>

              <h2>6. Data Retention</h2>
              <p>We retain your data only as long as necessary for the purposes for which it was collected, or as required by law.</p>

              <h2>7. Data Security</h2>
              <p>We implement technical and organizational measures to protect your data, including encryption and secure servers.</p>

              <h2>8. Cookies</h2>
              <p>We use Google Analytics with Google Consent Mode for traffic analysis. Google Analytics cookies (e.g. _ga) are stored only after you accept them in the cookie banner. Until you accept, or if you decline, Google Analytics stores no cookies and receives only anonymous cookieless signals (e.g. that a page was visited). You can change your choice at any time via “Cookie settings” at the bottom of the site. Your choice is stored in your browser (localStorage), not in a cookie.</p>

              <h2>9. Contact</h2>
              <p>For questions about your personal data, contact us:</p>
              <ul>
                <li>Email: contact@biolabdata.com</li>
              </ul>

              <h2>10. Policy Changes</h2>
              <p>We may update this policy periodically. Changes will be posted on this page.</p>
            </>
          )}
        </div>
      </div>
    </section>
    </>
  );
}
