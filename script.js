document.getElementById('generator-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Get all form data
    const websiteURL = document.getElementById('website-url').value;
    const websiteName = document.getElementById('website-name').value;
    const websiteType = document.getElementById('website-type').value;
    const entityType = document.getElementById('entity-type').value;
    const country = document.getElementById('country').value;
    const contactEmail = document.getElementById('contact-email').value;
    const contactMobile = document.getElementById('contact-mobile').value;
    const address = document.getElementById('address').value;
    const accounts = document.getElementById('accounts').value;
    const userContent = document.getElementById('user-content').value;
    const buyGoods = document.getElementById('buy-goods').value;
    const subscriptions = document.getElementById('subscriptions').value;
    const trademarkProperty = document.getElementById('trademark-property').value;
    const useFeedback = document.getElementById('use-feedback').value;
    const promotions = document.getElementById('promotions').value;
    const contactTC = document.getElementById('contact-tc').value;
    const contactPP = document.getElementById('contact-pp').value;
    const personalInfoCheckboxes = document.querySelectorAll('input[name="personal-info"]:checked');
    const personalInfo = Array.from(personalInfoCheckboxes).map(cb => cb.value);

    // Get current date
    const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Generate content for each page
    const contactUsContent = generateContactUs(websiteName, contactEmail, contactMobile, address);
    const aboutUsContent = generateAboutUs(websiteName, websiteURL, entityType, websiteType);
    const termsAndConditionsContent = generateTermsAndConditions(websiteName, websiteURL, contactTC, accounts, userContent, buyGoods, subscriptions, trademarkProperty, useFeedback, promotions);
    const privacyPolicyContent = generatePrivacyPolicy(websiteName, websiteURL, country, contactEmail, contactPP, personalInfo, currentDate);

    // Display the generated content
    document.getElementById('contact-text-output').value = contactUsContent.text;
    document.getElementById('contact-html-output').value = contactUsContent.html;

    document.getElementById('about-text-output').value = aboutUsContent.text;
    document.getElementById('about-html-output').value = aboutUsContent.html;

    document.getElementById('terms-text-output').value = termsAndConditionsContent.text;
    document.getElementById('terms-html-output').value = termsAndConditionsContent.html;

    document.getElementById('privacy-text-output').value = privacyPolicyContent.text;
    document.getElementById('privacy-html-output').value = privacyPolicyContent.html;

    document.getElementById('results').classList.remove('hidden');
});

// Function to handle tab switching
function showContent(tabId, button) {
    const parentContainer = button.closest('.page-output');

    // Hide all tab contents
    parentContainer.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Deactivate all tab buttons
    parentContainer.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show the selected tab content
    document.getElementById(tabId).classList.add('active');

    // Activate the clicked button
    button.classList.add('active');
}

// Function to copy content to clipboard
function copyContent(elementId) {
    const textarea = document.getElementById(elementId);
    textarea.select();
    textarea.setSelectionRange(0, 99999); // For mobile devices
    navigator.clipboard.writeText(textarea.value)
        .then(() => {
            alert('Content copied to clipboard!');
        })
        .catch(err => {
            console.error('Failed to copy content: ', err);
            alert('Failed to copy content.');
        });
}

// --- Content Generation Functions ---

function generateContactUs(name, email, mobile, address) {
    const textContent = `
Contact Us

Thank you for your interest in ${name}. We are here to help and answer any questions you might have. We look forward to hearing from you.

Our Team

For general inquiries, please contact us using the information below:

Email: ${email}
Mobile: ${mobile || 'Not provided'}
Address: ${address}

You can also reach out to us through our social media channels or by filling out the contact form on our website.
    `.trim();

    const htmlContent = `
<h1>Contact Us</h1>
<p>Thank you for your interest in <strong>${name}</strong>. We are here to help and answer any questions you might have. We look forward to hearing from you.</p>

<h2>Our Team</h2>
<p>For general inquiries, please contact us using the information below:</p>
<ul>
    <li><strong>Email:</strong> <a href="mailto:${email}">${email}</a></li>
    <li><strong>Mobile:</strong> ${mobile || 'Not provided'}</li>
    <li><strong>Address:</strong> ${address}</li>
</ul>
<p>You can also reach out to us through our social media channels or by filling out the contact form on our website.</p>
    `.trim();

    return {
        text: textContent,
        html: htmlContent
    };
}

function generateAboutUs(name, url, entity, type) {
    const textContent = `
About Us

Welcome to ${name}!

Our website URL is: ${url}

We are a ${entity.toLowerCase()} and we operate as a ${type.toLowerCase()}.

${name} was created to... (Add a brief description of your mission, values, and what your website/app does).

Our Mission

Our mission is to... (Describe your core purpose).

Our Vision

Our vision is to... (Describe your long-term goals).

Contact Us

For any questions, feel free to reach out to us.
    `.trim();

    const htmlContent = `
<h1>About Us</h1>
<p>Welcome to <strong>${name}</strong>!</p>
<p>Our website URL is: <a href="${url}">${url}</a></p>
<p>We are a ${entity.toLowerCase()} and we operate as a ${type.toLowerCase()}.</p>
<p><strong>${name}</strong> was created to... <em>(Add a brief description of your mission, values, and what your website/app does).</em></p>

<h2>Our Mission</h2>
<p>Our mission is to... <em>(Describe your core purpose).</em></p>

<h2>Our Vision</h2>
<p>Our vision is to... <em>(Describe your long-term goals).</em></p>

<h2>Contact Us</h2>
<p>For any questions, feel free to reach out to us.</p>
    `.trim();

    return {
        text: textContent,
        html: htmlContent
    };
}

function generateTermsAndConditions(name, url, contactTC, accounts, userContent, buyGoods, subscriptions, trademark, feedback, promotions) {
    const contactInfo = {
        'email': `By email: ${document.getElementById('contact-email').value}`,
        'phone': `By phone number: ${document.getElementById('contact-mobile').value}`,
        'page': `By visiting the contact page on our website: ${url}/contact`
    };

    const textContent = `
Terms and Conditions

Last updated: ${new Date().toLocaleDateString()}

Please read these terms and conditions carefully before using Our Service.

Interpretation and Definitions
The words of which the initial letter is capitalized have meanings defined under the following conditions.

Company (referred to as either "the Company", "We", "Us" or "Our") refers to ${name}.
Website refers to ${name}, accessible from ${url}.
You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.

${accounts === 'Yes' ? 'User Accounts\nIf you create an account with us, you are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.' : ''}
${userContent === 'Yes' ? 'User-Generated Content\nOur Service may allow you to post content. You are responsible for the content that you post on the Service, including its legality, reliability, and appropriateness.' : ''}
${buyGoods === 'Yes' ? 'Purchases\nIf you wish to purchase any product or service made available through the Service, you may be asked to supply certain information relevant to your purchase, including, without limitation, your credit card number and billing address.' : ''}
${subscriptions === 'Yes' ? 'Subscriptions\nSome parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring basis.' : ''}
${trademark === 'Yes' ? 'Intellectual Property\nThe Service and its original content (excluding content provided by you or other users), features, and functionality are and will remain the exclusive property of the Company and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of the Company.' : ''}
${feedback === 'Yes' ? 'Feedback\nYou agree that any feedback, suggestions, ideas, or other information that you provide to us will be our property. We will be entitled to the unrestricted use and dissemination of these submissions for any purpose, commercial or otherwise, without acknowledgment or compensation to you.' : ''}
${promotions === 'Yes' ? 'Promotions\nAny promotions, contests, sweepstakes, or other offers made available through the Service may be governed by rules that are separate from these Terms. If you participate in any promotions, please review the applicable rules as well as our Privacy Policy.' : ''}

Limitation of Liability
To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever.

"AS IS" and "AS AVAILABLE" Disclaimer
The Service is provided to you "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind.

Contact Us
If you have any questions about these Terms and Conditions, you can contact us:
${contactInfo[contactTC]}
    `.trim();

    const htmlContent = `
<h1>Terms and Conditions</h1>
<p>Last updated: ${new Date().toLocaleDateString()}</p>
<p>Please read these terms and conditions carefully before using Our Service.</p>
<h2>Interpretation and Definitions</h2>
<h3>Interpretation</h3>
<p>The words of which the initial letter is capitalized have meanings defined under the following conditions.</p>
<h3>Definitions</h3>
<ul>
    <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our") refers to ${name}.</li>
    <li><strong>Website</strong> refers to ${name}, accessible from <a href="${url}">${url}</a>.</li>
    <li><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
</ul>
${accounts === 'Yes' ? '<h3>User Accounts</h3><p>If you create an account with us, you are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.</p>' : ''}
${userContent === 'Yes' ? '<h3>User-Generated Content</h3><p>Our Service may allow you to post content. You are responsible for the content that you post on the Service, including its legality, reliability, and appropriateness.</p>' : ''}
${buyGoods === 'Yes' ? '<h3>Purchases</h3><p>If you wish to purchase any product or service made available through the Service, you may be asked to supply certain information relevant to your purchase, including, without limitation, your credit card number and billing address.</p>' : ''}
${subscriptions === 'Yes' ? '<h3>Subscriptions</h3><p>Some parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring basis.</p>' : ''}
${trademark === 'Yes' ? '<h3>Intellectual Property</h3><p>The Service and its original content (excluding content provided by you or other users), features, and functionality are and will remain the exclusive property of the Company and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of the Company.</p>' : ''}
${feedback === 'Yes' ? '<h3>Feedback</h3><p>You agree that any feedback, suggestions, ideas, or other information that you provide to us will be our property. We will be entitled to the unrestricted use and dissemination of these submissions for any purpose, commercial or otherwise, without acknowledgment or compensation to you.</p>' : ''}
${promotions === 'Yes' ? '<h3>Promotions</h3><p>Any promotions, contests, sweepstakes, or other offers made available through the Service may be governed by rules that are separate from these Terms. If you participate in any promotions, please review the applicable rules as well as our Privacy Policy.</p>' : ''}
<h2>Limitation of Liability</h2>
<p>To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever.</p>
<h2>"AS IS" and "AS AVAILABLE" Disclaimer</h2>
<p>The Service is provided to you "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind.</p>
<h2>Contact Us</h2>
<p>If you have any questions about these Terms and Conditions, you can contact us:</p>
<p>${contactInfo[contactTC]}</p>
    `.trim();

    return {
        text: textContent,
        html: htmlContent
    };
}

function generatePrivacyPolicy(name, url, country, email, contactPP, personalInfo, currentDate) {
    const contactInfo = {
        'email': `By email: ${email}`,
        'page': `By visiting a page on our website: <a href="${url}/contact">Contact Us</a>`,
        'phone': `By phone number: ${document.getElementById('contact-mobile').value}`,
        'post': `By sending post mail: ${document.getElementById('address').value}`
    };

    const personalInfoList = personalInfo.map(item => `\n- ${item}`).join('');

    const textContent = `
Privacy Policy
Last updated: ${currentDate}

This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.

We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy. This Privacy Policy has been created with the help of the Privacy Policy Generator.

Interpretation and Definitions
Interpretation
The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.

Definitions
For the purposes of this Privacy Policy:
Account means a unique account created for You to access our Service or parts of our Service.
Affiliate means an entity that controls, is controlled by or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
Company (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to ${name}.
Cookies are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.
Country refers to: ${country}
Device means any device that can access the Service such as a computer, a cellphone or a digital tablet.
Personal Data is any information that relates to an identified or identifiable individual.
Service refers to the Website.
Service Provider means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.
Usage Data refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).
Website refers to ${name}, accessible from [${url}](${url})
You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.

Collecting and Using Your Personal Data
Types of Data Collected
Personal Data
While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:
${personalInfoList}

Usage Data
Usage Data is collected automatically when using the Service.
Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.
We may also collect information that Your browser sends whenever You visit our Service or when You access the Service by or through a mobile device.

Tracking Technologies and Cookies
We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies used are beacons, tags, and scripts to collect and track information and to improve and analyze Our Service. The technologies We use may include:
Cookies or Browser Cookies. A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of our Service. Unless you have adjusted Your browser setting so that it will refuse Cookies, our Service may use Cookies.
Web Beacons. Certain sections of our Service and our emails may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company, for example, to count users who have visited those pages or opened an email and for other related website statistics (for example, recording the popularity of a certain section and verifying system and server integrity).
Cookies can be "Persistent" or "Session" Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser. You can learn more about cookies on TermsFeed website article.

We use both Session and Persistent Cookies for the purposes set out below:
Necessary / Essential Cookies
Type: Session Cookies
Administered by: Us
Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.
Cookies Policy / Notice Acceptance Cookies
Type: Persistent Cookies
Administered by: Us
Purpose: These Cookies identify if users have accepted the use of cookies on the Website.
Functionality Cookies
Type: Persistent Cookies
Administered by: Us
Purpose: These Cookies allow us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.
For more information about the cookies we use and your choices regarding cookies, please visit our Cookies Policy or the Cookies section of our Privacy Policy.

Use of Your Personal Data
The Company may use Personal Data for the following purposes:
To provide and maintain our Service, including to monitor the usage of our Service.
To manage Your Account: to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.
For the performance of a contract: the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.
To contact You: To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application's push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.
To provide You with news, special offers and general information about other goods, services and events which we offer that are similar to those that you have already purchased or enquired about unless You have opted not to receive such information.
To manage Your requests: To attend and manage Your requests to Us.
For business transfers: We may use Your information to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about our Service users is among the assets transferred.
For other purposes: We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service, products, services, marketing and your experience.

We may share Your personal information in the following situations:
With Service Providers: We may share Your personal information with Service Providers to monitor and analyze the use of our Service, to contact You.
For business transfers: We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.
With Affiliates: We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.
With business partners: We may share Your information with Our business partners to offer You certain products, services or promotions.
With other users: when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.
With Your consent: We may disclose Your personal information for any other purpose with Your consent.

Retention of Your Personal Data
The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.

The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer time periods.

Transfer of Your Personal Data
Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from Your jurisdiction.

Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.

The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.

Delete Your Personal Data
You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.

Our Service may give You the ability to delete certain information about You from within the Service.

You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.

Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.

Disclosure of Your Personal Data
Business Transactions
If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.

Law enforcement
Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).

Other legal requirements
The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:
Comply with a legal obligation
Protect and defend the rights or property of the Company
Prevent or investigate possible wrongdoing in connection with the Service
Protect the personal safety of Users of the Service or the public
Protect against legal liability

Security of Your Personal Data
The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.

Children's Privacy
Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.

If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.

Links to Other Websites
Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.

We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.

Changes to this Privacy Policy
We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.

We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy.

You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.

Contact Us
If you have any questions about this Privacy Policy, You can contact us:
${contactInfo[contactPP]}
    `.trim();

    const htmlContent = `
<h1>Privacy Policy</h1>
<p>Last updated: ${currentDate}</p>
<p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
<p>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy. This Privacy Policy has been created with the help of the <a href="https://www.termsfeed.com/privacy-policy-generator/" target="_blank">Privacy Policy Generator</a>.</p>
<h2>Interpretation and Definitions</h2>
<h3>Interpretation</h3>
<p>The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
<h3>Definitions</h3>
<p>For the purposes of this Privacy Policy:</p>
<ul>
<li><p><strong>Account</strong> means a unique account created for You to access our Service or parts of our Service.</p></li>
<li><p><strong>Affiliate</strong> means an entity that controls, is controlled by or is under common control with a party, where &quot;control&quot; means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</p></li>
<li><p><strong>Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Agreement) refers to ${name}.</p></li>
<li><p><strong>Cookies</strong> are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.</p></li>
<li><p><strong>Country</strong> refers to: ${country}</p></li>
<li><p><strong>Device</strong> means any device that can access the Service such as a computer, a cellphone or a digital tablet.</p></li>
<li><p><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</p></li>
<li><p><strong>Service</strong> refers to the Website.</p></li>
<li><p><strong>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.</p></li>
<li><p><strong>Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).</p></li>
<li><p><strong>Website</strong> refers to ${name}, accessible from <a href="${url}">${url}</a></p></li>
<li><p><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</p></li>
</ul>
<h2>Collecting and Using Your Personal Data</h2>
<h3>Types of Data Collected</h3>
<h4>Personal Data</h4>
<p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:</p>
<ul>
    ${personalInfo.map(item => `<li><p>${item}</p></li>`).join('')}
</ul>
<h4>Usage Data</h4>
<p>Usage Data is collected automatically when using the Service.</p>
<p>Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>
<p>When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.</p>
<p>We may also collect information that Your browser sends whenever You visit our Service or when You access the Service by or through a mobile device.</p>
<h4>Tracking Technologies and Cookies</h4>
<p>We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies used are beacons, tags, and scripts to collect and track information and to improve and analyze Our Service. The technologies We use may include:</p>
<ul>
    <li><strong>Cookies or Browser Cookies.</strong> A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of our Service. Unless you have adjusted Your browser setting so that it will refuse Cookies, our Service may use Cookies.</li>
    <li><strong>Web Beacons.</strong> Certain sections of our Service and our emails may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company, for example, to count users who have visited those pages or opened an email and for other related website statistics (for example, recording the popularity of a certain section and verifying system and server integrity).</li>
</ul>
<p>Cookies can be "Persistent" or "Session" Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser. You can learn more about cookies on <a href="https://www.termsfeed.com/blog/cookies/#What_Are_Cookies" target="_blank">TermsFeed website</a> article.</p>
<p>We use both Session and Persistent Cookies for the purposes set out below:</p>
<ul>
    <li><p><strong>Necessary / Essential Cookies</strong></p><p>Type: Session Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.</p></li>
    <li><p><strong>Cookies Policy / Notice Acceptance Cookies</strong></p><p>Type: Persistent Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies identify if users have accepted the use of cookies on the Website.</p></li>
    <li><p><strong>Functionality Cookies</strong></p><p>Type: Persistent Cookies</p><p>Administered by: Us</p><p>Purpose: These Cookies allow us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.</p></li>
</ul>
<p>For more information about the cookies we use and your choices regarding cookies, please visit our Cookies Policy or the Cookies section of our Privacy Policy.</p>
<h3>Use of Your Personal Data</h3>
<p>The Company may use Personal Data for the following purposes:</p>
<ul>
    <li><p><strong>To provide and maintain our Service</strong>, including to monitor the usage of our Service.</p></li>
    <li><p><strong>To manage Your Account:</strong> to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.</p></li>
    <li><p><strong>For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.</p></li>
    <li><p><strong>To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application's push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.</p></li>
    <li><p><strong>To provide You</strong> with news, special offers and general information about other goods, services and events which we offer that are similar to those that you have already purchased or enquired about unless You have opted not to receive such information.</p></li>
    <li><p><strong>To manage Your requests:</strong> To attend and manage Your requests to Us.</p></li>
    <li><p><strong>For business transfers:</strong> We may use Your information to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about our Service users is among the assets transferred.</p></li>
    <li><p><strong>For other purposes</strong>: We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service, products, services, marketing and your experience.</p></li>
</ul>
<p>We may share Your personal information in the following situations:</p>
<ul>
    <li><strong>With Service Providers:</strong> We may share Your personal information with Service Providers to monitor and analyze the use of our Service, to contact You.</li>
    <li><strong>For business transfers:</strong> We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.</li>
    <li><strong>With Affiliates:</strong> We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.</li>
    <li><strong>With business partners:</strong> We may share Your information with Our business partners to offer You certain products, services or promotions.</li>
    <li><strong>With other users:</strong> when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.</li>
    <li><strong>With Your consent</strong>: We may disclose Your personal information for any other purpose with Your consent.</li>
</ul>
<h3>Retention of Your Personal Data</h3>
<p>The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.</p>
<p>The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer time periods.</p>
<h3>Transfer of Your Personal Data</h3>
<p>Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to &mdash; and maintained on &mdash; computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from Your jurisdiction.</p>
<p>Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.</p>
<p>The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.</p>
<h3>Delete Your Personal Data</h3>
<p>You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.</p>
<p>Our Service may give You the ability to delete certain information about You from within the Service.</p>
<p>You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.</p>
<p>Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.</p>
<h3>Disclosure of Your Personal Data</h3>
<h4>Business Transactions</h4>
<p>If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</p>
<h4>Law enforcement</h4>
<p>Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).</p>
<h4>Other legal requirements</h4>
<p>The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:</p>
<ul>
<li>Comply with a legal obligation</li>
<li>Protect and defend the rights or property of the Company</li>
<li>Prevent or investigate possible wrongdoing in connection with the Service</li>
<li>Protect the personal safety of Users of the Service or the public</li>
<li>Protect against legal liability</li>
</ul>
<h3>Security of Your Personal Data</h3>
<p>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.</p>
<h2>Children's Privacy</h2>
<p>Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.</p>
<p>If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.</p>
<h2>Links to Other Websites</h2>
<p>Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.</p>
<p>We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.</p>
<h2>Changes to this Privacy Policy</h2>
<p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
<p>We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy.</p>
<p>You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
<h2>Contact Us</h2>
<p>If you have any questions about this Privacy Policy, You can contact us:</p>
<p>${contactInfo[contactPP]}</p>
<p>Generated using <a href="https://www.termsfeed.com/privacy-policy-generator/" target="_blank">TermsFeed Privacy Policy Generator</a></p>
    `.trim();

    return {
        text: textContent,
        html: htmlContent
    };
}