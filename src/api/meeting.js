const simulateDelay = (ms = 500) => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const mockSignatureRecords = {
  'M202403001': {
    status: 'pending',
    initiatedAt: null,
    completedAt: null,
    signers: [
      { id: 1, name: '张经理', role: '主持人', status: 'pending', signedAt: null },
      { id: 2, name: '李董事', role: '董事', status: 'pending', signedAt: null },
      { id: 3, name: '王监事', role: '监事', status: 'pending', signedAt: null },
      { id: 4, name: '赵股东', role: '股东代表', status: 'pending', signedAt: null }
    ],
    documents: [
      { id: 'DOC001', name: '2023年度财务报告', type: 'pdf', status: 'pending' },
      { id: 'DOC002', name: '新任董事选举决议', type: 'pdf', status: 'pending' },
      { id: 'DOC003', name: '2023年度分红方案', type: 'pdf', status: 'pending' }
    ]
  },
  'M202403002': {
    status: 'completed',
    initiatedAt: '2024-03-10 09:00:00',
    completedAt: '2024-03-10 11:30:00',
    signers: [
      { id: 1, name: '董事长', role: '主持人', status: 'signed', signedAt: '2024-03-10 09:15:00' },
      { id: 2, name: '张董事', role: '董事', status: 'signed', signedAt: '2024-03-10 09:30:00' },
      { id: 3, name: '李董事', role: '董事', status: 'signed', signedAt: '2024-03-10 09:45:00' }
    ],
    documents: [
      { id: 'DOC001', name: '2024年度经营计划', type: 'pdf', status: 'signed' },
      { id: 'DOC002', name: '重大投资项目决议', type: 'pdf', status: 'signed' }
    ]
  },
  'M202403003': {
    status: 'not_initiated',
    initiatedAt: null,
    completedAt: null,
    signers: [
      { id: 1, name: '董事长', role: '主持人', status: 'pending', signedAt: null },
      { id: 2, name: '总经理', role: '报告人', status: 'pending', signedAt: null },
      { id: 3, name: '财务总监', role: '报告人', status: 'pending', signedAt: null }
    ],
    documents: [
      { id: 'DOC001', name: '2023年度工作报告', type: 'pdf', status: 'pending' },
      { id: 'DOC002', name: '2023年度财务决算', type: 'pdf', status: 'pending' },
      { id: 'DOC003', name: '2023年度利润分配方案', type: 'pdf', status: 'pending' }
    ]
  }
}

export async function initiateSignature(meetingId) {
  await simulateDelay(800)

  if (!mockSignatureRecords[meetingId]) {
    mockSignatureRecords[meetingId] = {
      status: 'pending',
      initiatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      completedAt: null,
      signers: [],
      documents: []
    }
  }

  const record = mockSignatureRecords[meetingId]

  if (record.status === 'completed') {
    return {
      success: false,
      data: null,
      message: '该会议已完成签章，无法重复发起'
    }
  }

  if (record.status === 'pending' || record.status === 'in_progress') {
    return {
      success: false,
      data: null,
      message: '该会议签章已发起，请勿重复操作'
    }
  }

  record.status = 'pending'
  record.initiatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19)

  return {
    success: true,
    data: {
      meetingId,
      status: record.status,
      initiatedAt: record.initiatedAt,
      signerCount: record.signers.length,
      documentCount: record.documents.length
    },
    message: '签章发起成功，已通知相关签章人员'
  }
}

export async function getSignatureStatus(meetingId) {
  await simulateDelay(300)

  if (!mockSignatureRecords[meetingId]) {
    return {
      success: true,
      data: {
        meetingId,
        status: 'not_initiated',
        statusText: '待发起',
        initiatedAt: null,
        completedAt: null,
        progress: {
          total: 0,
          signed: 0,
          pending: 0
        }
      },
      message: '该会议尚未发起签章'
    }
  }

  const record = mockSignatureRecords[meetingId]
  const statusTextMap = {
    'not_initiated': '待发起',
    'pending': '待签章',
    'in_progress': '签章中',
    'completed': '已完成',
    'revoked': '已撤回'
  }

  const signedCount = record.signers.filter(s => s.status === 'signed').length
  const pendingCount = record.signers.filter(s => s.status === 'pending').length

  return {
    success: true,
    data: {
      meetingId,
      status: record.status,
      statusText: statusTextMap[record.status] || '未知状态',
      initiatedAt: record.initiatedAt,
      completedAt: record.completedAt,
      progress: {
        total: record.signers.length,
        signed: signedCount,
        pending: pendingCount
      }
    },
    message: '签章状态查询成功'
  }
}

export async function getSignatureRecords(meetingId) {
  await simulateDelay(500)

  if (!mockSignatureRecords[meetingId]) {
    return {
      success: true,
      data: {
        meetingId,
        status: 'not_initiated',
        initiatedAt: null,
        completedAt: null,
        signers: [],
        documents: [],
        history: []
      },
      message: '该会议暂无签章记录'
    }
  }

  const record = mockSignatureRecords[meetingId]
  const history = []

  if (record.initiatedAt) {
    history.push({
      action: 'initiate',
      time: record.initiatedAt,
      operator: '系统管理员',
      description: '发起签章流程'
    })
  }

  record.signers.forEach(signer => {
    if (signer.signedAt) {
      history.push({
        action: 'sign',
        time: signer.signedAt,
        operator: signer.name,
        description: `${signer.name}(${signer.role})完成签章`
      })
    }
  })

  if (record.completedAt) {
    history.push({
      action: 'complete',
      time: record.completedAt,
      operator: '系统',
      description: '签章流程完成'
    })
  }

  return {
    success: true,
    data: {
      meetingId,
      status: record.status,
      initiatedAt: record.initiatedAt,
      completedAt: record.completedAt,
      signers: record.signers,
      documents: record.documents,
      history
    },
    message: '签章记录查询成功'
  }
}

export async function revokeSignature(meetingId) {
  await simulateDelay(600)

  if (!mockSignatureRecords[meetingId]) {
    return {
      success: false,
      data: null,
      message: '该会议不存在签章记录'
    }
  }

  const record = mockSignatureRecords[meetingId]

  if (record.status === 'not_initiated') {
    return {
      success: false,
      data: null,
      message: '该会议尚未发起签章，无需撤回'
    }
  }

  if (record.status === 'completed') {
    return {
      success: false,
      data: null,
      message: '该会议签章已完成，无法撤回'
    }
  }

  if (record.status === 'revoked') {
    return {
      success: false,
      data: null,
      message: '该会议签章已撤回，请勿重复操作'
    }
  }

  record.status = 'revoked'
  record.signers.forEach(signer => {
    if (signer.status !== 'signed') {
      signer.status = 'revoked'
    }
  })

  return {
    success: true,
    data: {
      meetingId,
      status: 'revoked',
      revokedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      affectedSigners: record.signers.filter(s => s.status === 'revoked').length
    },
    message: '签章已成功撤回，已通知相关签章人员'
  }
}