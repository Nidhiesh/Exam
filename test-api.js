// Test script to create an exam and add questions
const http = require('http');

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5001,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            data: JSON.parse(responseData)
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: responseData
          });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function test() {
  try {
    // 1. Create an exam
    console.log('📚 Creating exam...');
    const createRes = await makeRequest('POST', '/api/exam/create', {
      title: 'Math Quiz',
      duration: 30
    });
    console.log('✅ Exam created:', createRes);
    const examId = createRes.data.exam._id;

    // 2. Add a question
    console.log('\n📝 Adding question...');
    const addRes = await makeRequest('POST', `/api/exam/${examId}/add-question`, {
      question: 'What is 2 + 2?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '4'
    });
    console.log('✅ Question added:', addRes);

    // 3. Get the exam
    console.log('\n🔍 Getting exam...');
    const getRes = await makeRequest('GET', `/api/exam/${examId}`);
    console.log('✅ Exam retrieved:', getRes);

  } catch (err) {
    console.error('❌ Error:', err);
  }
}

test();
