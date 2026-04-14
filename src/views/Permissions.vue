<template>
  <div class="permissions-page">
    <AppHeader @toggle-sidebar="toggleSidebar" />
    <AppSidebar
      :is-open="sidebarOpen"
      active-menu="permissions"
      @close="closeSidebar"
    />

    <div class="main-container">
      <main class="content">
        <div class="page-header">
          <h1 class="page-title">权限管理</h1>
        </div>

        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-label">系统用户</div>
            <div class="stat-value">28</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">管理员</div>
            <div class="stat-value">3</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">业务经理</div>
            <div class="stat-value">8</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">操作员</div>
            <div class="stat-value">17</div>
          </div>
        </div>

        <div class="tabs">
          <div
            class="tab"
            :class="{ active: activeTab === 'user' }"
            @click="switchTab('user')"
          >用户管理</div>
          <div
            class="tab"
            :class="{ active: activeTab === 'institution-info' }"
            @click="switchTab('institution-info')"
          >机构信息</div>
          <div
            class="tab"
            :class="{ active: activeTab === 'role' }"
            @click="switchTab('role')"
          >角色管理</div>
          <div
            class="tab"
            :class="{ active: activeTab === 'institution' }"
            @click="switchTab('institution')"
          >权限配置</div>
          <div
            class="tab"
            :class="{ active: activeTab === 'log' }"
            @click="switchTab('log')"
          >操作日志</div>
        </div>

        <div v-if="activeTab === 'user'" class="filter-bar">
          <div class="filter-group">
            <span class="filter-label">用户工号：</span>
            <input type="text" class="filter-input" v-model="filters.userId" placeholder="请输入用户工号">
          </div>
          <div class="filter-group">
            <span class="filter-label">姓名：</span>
            <input type="text" class="filter-input" v-model="filters.userName" placeholder="请输入姓名">
          </div>
          <div class="filter-group">
            <span class="filter-label">所属机构：</span>
            <select class="filter-select" v-model="filters.institution">
              <option value="">全部</option>
              <option v-for="inst in institutions" :key="inst.id" :value="inst.name">{{ inst.name }}</option>
            </select>
          </div>
          <div class="filter-actions">
            <button class="btn btn-primary" @click="openAddUserModal">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              新增用户
            </button>
          </div>
        </div>

        <div v-if="activeTab === 'user'" class="content-area">
          <div class="card">
            <DataTable
              :columns="userColumns"
              :data="filteredUsers"
            >
              <template #role="{ value }">
                <span class="role-badge" :class="getRoleClass(value)">{{ value }}</span>
              </template>
              <template #status="{ value }">
                <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
              </template>
              <template #action="{ row }">
                <div class="action-btns">
                  <button class="btn-icon" title="编辑" @click.stop="openEditUserModal(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                </div>
              </template>
            </DataTable>
            <div class="pagination">
              <span class="page-info">显示 1-{{ filteredUsers.length }} 条，共 {{ filteredUsers.length }} 条记录</span>
              <div class="page-btns">
                <button class="page-btn">上一页</button>
                <button class="page-btn active">1</button>
                <button class="page-btn">2</button>
                <button class="page-btn">3</button>
                <button class="page-btn">4</button>
                <button class="page-btn">5</button>
                <button class="page-btn">下一页</button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'institution-info'" class="content-area">
          <div class="filter-bar">
            <div class="filter-group">
              <span class="filter-label">机构类型：</span>
              <select class="filter-select" v-model="institutionFilters.type">
                <option value="">全部</option>
                <option value="国有企业">国有企业</option>
                <option value="民营企业">民营企业</option>
                <option value="外资企业">外资企业</option>
                <option value="其他">其他</option>
              </select>
            </div>
            <div class="filter-group">
              <span class="filter-label">机构状态：</span>
              <select class="filter-select" v-model="institutionFilters.status">
                <option value="">全部</option>
                <option value="正常">正常</option>
                <option value="已注销">已注销</option>
              </select>
            </div>
            <div class="filter-group">
              <span class="filter-label">所属地区：</span>
              <select class="filter-select" v-model="institutionFilters.region">
                <option value="">全部</option>
                <option value="吉林省">吉林省</option>
                <option value="北京市">北京市</option>
                <option value="上海市">上海市</option>
                <option value="其他">其他</option>
              </select>
            </div>
            <div class="filter-actions">
              <button class="btn btn-secondary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                导出机构列表
              </button>
              <button class="btn btn-primary" @click="openAddInstitutionModal">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                新增机构
              </button>
            </div>
          </div>

          <div class="card">
            <DataTable
              :columns="institutionInfoColumns"
              :data="filteredInstitutions"
            >
              <template #name="{ value }">
                <span class="institution-name">{{ value }}</span>
              </template>
              <template #type="{ value }">
                <span class="institution-type" :class="getInstitutionTypeClass(value)">{{ value }}</span>
              </template>
              <template #status="{ value }">
                <span class="status-badge" :class="getInstitutionStatusClass(value)">{{ value }}</span>
              </template>
              <template #action="{ row }">
                <div class="action-btns">
                  <button class="btn-icon" title="查看详情" @click.stop="openInstitutionDetailModal(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                  <button class="btn-icon" title="编辑" @click.stop="openEditInstitutionModal(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button class="btn-icon" title="删除" @click.stop="openDeleteInstitutionModal(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </template>
            </DataTable>
            <div class="pagination">
              <span class="page-info">显示 1-{{ filteredInstitutions.length }} 条，共 {{ institutions.length }} 条记录</span>
              <div class="page-btns">
                <button class="page-btn">上一页</button>
                <button class="page-btn active">1</button>
                <button class="page-btn">2</button>
                <button class="page-btn">3</button>
                <button class="page-btn">下一页</button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'role'" class="content-area">
          <div class="filter-bar">
            <div class="filter-group">
              <span class="filter-label">角色：</span>
              <select class="filter-select" v-model="roleFilter.roleName">
                <option value="">全部</option>
                <option value="系统管理员">系统管理员</option>
                <option value="业务经理">业务经理</option>
                <option value="操作员">操作员</option>
                <option value="审计员">审计员</option>
              </select>
            </div>
            <div class="filter-group">
              <span class="filter-label">状态：</span>
              <select class="filter-select" v-model="roleFilter.status">
                <option value="">全部</option>
                <option value="启用">启用</option>
                <option value="禁用">禁用</option>
              </select>
            </div>
            <div class="filter-actions">
              <button class="btn btn-primary" @click="openAddRoleModal">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                新增角色
              </button>
            </div>
          </div>
          <div class="card">
            <DataTable
              :columns="roleColumns"
              :data="filteredRoles"
            >
              <template #status="{ value }">
                <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
              </template>
              <template #action="{ row }">
                <div class="action-btns">
                  <button class="btn-icon" title="编辑" @click.stop="openEditRoleModal(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button class="btn-icon" title="删除" @click.stop="deleteRole(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </template>
            </DataTable>
          </div>
        </div>

        <div v-if="activeTab === 'institution'" class="content-area">
          <div class="filter-bar">
            <div class="filter-group">
              <span class="filter-label">用户：</span>
              <input
                type="text"
                class="filter-select user-select-input"
                :value="selectedUserDisplay"
                placeholder="点击选择用户"
                readonly
                @click="openUserSelector"
                style="cursor: pointer;"
              />
            </div>
            <div class="filter-group">
              <span class="filter-label">查询权限机构：</span>
              <select class="filter-select" v-model="institutionForm.institution">
                <option value="">全部机构</option>
                <option v-for="inst in institutions" :key="inst.id" :value="inst.name">{{ inst.name }}</option>
              </select>
            </div>
            <div class="filter-actions">
              <button class="btn btn-primary" @click="assignInstitutionPermission">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                分配权限
              </button>
            </div>
          </div>
          <div class="filter-bar menu-transfer-bar">
            <div class="filter-group full-width">
              <div class="transfer-header-row" @click="toggleMenuTransfer">
                <span class="filter-label">菜单选项</span>
                <div class="toggle-btn">
                  <span v-if="!menuTransferExpanded">展开</span>
                  <span v-else>收起</span>
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    stroke-width="2"
                    :class="{ rotated: menuTransferExpanded }"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
              <div v-show="menuTransferExpanded" class="transfer-content">
                <Transfer
                  :items="menuItems"
                  v-model="institutionForm.menuPermissions"
                />
              </div>
            </div>
          </div>
          <div class="card">
            <DataTable
              :columns="institutionColumns"
              :data="institutionPermissions"
            >
              <template #menuPermissions="{ value }">
                <div class="menu-permissions-cell">
                  <span v-for="(menu, index) in value" :key="index" class="menu-tag">{{ menu }}</span>
                </div>
              </template>
              <template #action="{ row }">
                <div class="action-btns">
                  <button class="btn-icon" title="详情" @click.stop="openPermissionDetail(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                  <button class="btn-icon" title="编辑" @click.stop="openEditPermissionModal(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button class="btn-icon" title="删除" @click.stop="removeInstitutionPermission(row)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </template>
            </DataTable>
          </div>
        </div>

        <Modal
          :is-open="permissionDetailOpen"
          title="权限详情"
          width="700px"
          @close="closePermissionDetail"
        >
          <div v-if="currentPermissionDetail" class="permission-detail">
            <div class="detail-section">
              <h4 class="section-title">用户基础信息</h4>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">用户名：</span>
                  <span class="info-value">{{ currentPermissionDetail.username }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">姓名：</span>
                  <span class="info-value">{{ currentPermissionDetail.name }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">所属机构：</span>
                  <span class="info-value">{{ currentPermissionDetail.institution }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">分配时间：</span>
                  <span class="info-value">{{ currentPermissionDetail.assignTime }}</span>
                </div>
              </div>
            </div>
            <div class="detail-section">
              <h4 class="section-title">机构权限</h4>
              <div class="permission-tags">
                <span class="permission-tag institution">{{ currentPermissionDetail.modules }}</span>
              </div>
            </div>
            <div class="detail-section">
              <h4 class="section-title">菜单权限</h4>
              <div class="permission-tags">
                <span v-for="(menu, index) in currentPermissionDetail.menuPermissions" :key="index" class="permission-tag menu">{{ menu }}</span>
              </div>
            </div>
            <div class="detail-section">
              <h4 class="section-title">操作权限</h4>
              <div class="operation-permissions">
                <div v-for="(operations, menu) in currentPermissionDetail.operationPermissions" :key="menu" class="operation-item">
                  <div class="operation-menu">{{ menu }}</div>
                  <div class="operation-list">
                    <span v-for="(op, index) in operations" :key="index" class="operation-tag">{{ op }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <template #footer>
            <button class="btn btn-secondary" @click="closePermissionDetail">关闭</button>
          </template>
        </Modal>

        <Modal
          :is-open="editPermissionModalOpen"
          title="编辑权限"
          width="700px"
          @close="closeEditPermissionModal"
        >
          <div v-if="editPermissionForm" class="edit-permission-form">
            <div class="form-section">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">用户名</label>
                  <input type="text" class="form-input" :value="editPermissionForm.name" disabled>
                </div>
                <div class="form-group">
                  <label class="form-label">所属机构</label>
                  <input type="text" class="form-input" :value="editPermissionForm.institution" disabled>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group full-width">
                  <label class="form-label">机构权限</label>
                  <select class="form-select" v-model="editPermissionForm.modules">
                    <option value="全部机构">全部机构</option>
                    <option v-for="inst in institutions" :key="inst.id" :value="inst.name">{{ inst.name }}</option>
                  </select>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group full-width">
                  <label class="form-label">菜单权限</label>
                  <Transfer
                    :items="menuItems"
                    v-model="editPermissionForm.menuPermissionsData"
                  />
                </div>
              </div>
            </div>
          </div>
          <template #footer>
            <button class="btn btn-secondary" @click="closeEditPermissionModal">取消</button>
            <button class="btn btn-primary" @click="saveEditPermission">保存</button>
          </template>
        </Modal>

        <div v-if="activeTab === 'log'" class="content-area">
          <div class="filter-bar">
            <div class="filter-group date-filter">
              <span class="filter-label">开始日期：</span>
              <DatePicker v-model="logFilters.startDate" placeholder="开始日期" />
            </div>
            <div class="filter-group date-filter">
              <span class="filter-label">结束日期：</span>
              <DatePicker v-model="logFilters.endDate" placeholder="结束日期" />
            </div>
            <div class="filter-group">
              <span class="filter-label">操作用户：</span>
              <select class="filter-select" v-model="logFilters.user">
                <option value="">全部</option>
                <option value="admin">admin</option>
                <option value="zhangjl">zhangjl</option>
                <option value="liwei">liwei</option>
              </select>
            </div>
          </div>
          <div class="card">
            <DataTable
              :columns="logColumns"
              :data="operationLogs"
            >
              <template #result="{ value }">
                <span class="status-badge" :class="getStatusClass(value)">{{ value }}</span>
              </template>
            </DataTable>
          </div>
        </div>
      </main>
    </div>

    <Modal
      :is-open="addUserModalOpen"
      title="新增用户"
      width="600px"
      @close="closeAddUserModal"
    >
      <div class="form-section">
        <div class="form-section-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">用户工号<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="userForm.userId" placeholder="请输入用户工号">
          </div>
          <div class="form-group">
            <label class="form-label">姓名<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="userForm.name" placeholder="请输入姓名">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">性别<span class="required">*</span></label>
            <select class="form-select" v-model="userForm.gender">
              <option value="">请选择性别</option>
              <option value="男">男</option>
              <option value="女">女</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">所属机构<span class="required">*</span></label>
            <select class="form-select" v-model="userForm.institution">
              <option value="">请选择所属机构</option>
              <option v-for="inst in institutions" :key="inst.id" :value="inst.name">{{ inst.name }}</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">手机号<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="userForm.phone" placeholder="请输入手机号">
          </div>
          <div class="form-group">
            <label class="form-label">身份证号<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="userForm.idCard" placeholder="请输入身份证号">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">状态<span class="required">*</span></label>
            <select class="form-select" v-model="userForm.status">
              <option value="启用">启用</option>
              <option value="禁用">禁用</option>
            </select>
          </div>
          <div class="form-group"></div>
        </div>
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="closeAddUserModal">取消</button>
        <button class="btn btn-primary" @click="saveUser">保存</button>
      </template>
    </Modal>

    <Modal
      :is-open="editUserModalOpen"
      title="编辑用户"
      width="600px"
      @close="closeEditUserModal"
    >
      <div class="form-section">
        <div class="form-section-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">用户工号</label>
            <input type="text" class="form-input" v-model="editUserForm.userId" readonly>
          </div>
          <div class="form-group">
            <label class="form-label">姓名<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editUserForm.name">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">性别<span class="required">*</span></label>
            <select class="form-select" v-model="editUserForm.gender">
              <option value="男">男</option>
              <option value="女">女</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">所属机构<span class="required">*</span></label>
            <select class="form-select" v-model="editUserForm.institution">
              <option v-for="inst in institutions" :key="inst.id" :value="inst.name">{{ inst.name }}</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">手机号<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editUserForm.phone">
          </div>
          <div class="form-group">
            <label class="form-label">身份证号<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editUserForm.idCard">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">状态<span class="required">*</span></label>
            <select class="form-select" v-model="editUserForm.status">
              <option value="启用">启用</option>
              <option value="禁用">禁用</option>
            </select>
          </div>
          <div class="form-group"></div>
        </div>
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="closeEditUserModal">取消</button>
        <button class="btn btn-primary" @click="updateUser">保存修改</button>
      </template>
    </Modal>

    <Modal
      :is-open="addRoleModalOpen"
      title="新增角色"
      width="600px"
      @close="closeAddRoleModal"
    >
      <div class="form-section">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">角色名称<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="roleForm.roleName" placeholder="请输入角色名称">
          </div>
          <div class="form-group">
            <label class="form-label">状态<span class="required">*</span></label>
            <select class="form-select" v-model="roleForm.status">
              <option value="启用">启用</option>
              <option value="禁用">禁用</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">角色描述</label>
            <textarea class="form-textarea" v-model="roleForm.description" placeholder="请输入角色描述"></textarea>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">绑定用户</label>
            <div class="user-search-wrapper">
              <div class="user-search-input-wrapper">
                <input
                  type="text"
                  class="form-input"
                  v-model="roleUserSearch"
                  placeholder="请输入姓名或工号搜索"
                  @input="handleRoleUserSearch"
                  @focus="showRoleUserDropdown = true"
                />
              </div>
              <div v-if="showRoleUserDropdown && filteredRoleUsers.length > 0" class="user-dropdown">
                <div
                  v-for="user in filteredRoleUsers"
                  :key="user.id"
                  class="user-dropdown-item"
                  :class="{ selected: roleForm.boundUsers.includes(user.id) }"
                  @click="toggleRoleUser(user.id)"
                >
                  <span class="user-dropdown-name">{{ user.name }}</span>
                  <span class="user-dropdown-id">{{ user.userId }}</span>
                  <svg v-if="roleForm.boundUsers.includes(user.id)" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </div>
              <div v-if="roleForm.boundUsers.length > 0" class="selected-users">
                <span
                  v-for="userId in roleForm.boundUsers"
                  :key="userId"
                  class="selected-user-tag"
                >
                  {{ getUserById(userId)?.name }}
                  <span class="remove-user" @click="removeRoleUser(userId)">×</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="closeAddRoleModal">取消</button>
        <button class="btn btn-primary" @click="saveRole">保存</button>
      </template>
    </Modal>

    <Modal
      :is-open="editRoleModalOpen"
      title="编辑角色"
      width="600px"
      @close="closeEditRoleModal"
    >
      <div class="form-section">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">角色名称<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editRoleForm.roleName">
          </div>
          <div class="form-group">
            <label class="form-label">状态<span class="required">*</span></label>
            <select class="form-select" v-model="editRoleForm.status">
              <option value="启用">启用</option>
              <option value="禁用">禁用</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">角色描述</label>
            <textarea class="form-textarea" v-model="editRoleForm.description"></textarea>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group full-width">
            <label class="form-label">绑定用户</label>
            <div class="user-search-wrapper">
              <div class="user-search-input-wrapper">
                <input
                  type="text"
                  class="form-input"
                  v-model="editRoleUserSearch"
                  placeholder="请输入姓名或工号搜索"
                  @input="handleEditRoleUserSearch"
                  @focus="showEditRoleUserDropdown = true"
                />
              </div>
              <div v-if="showEditRoleUserDropdown && filteredEditRoleUsers.length > 0" class="user-dropdown">
                <div
                  v-for="user in filteredEditRoleUsers"
                  :key="user.id"
                  class="user-dropdown-item"
                  :class="{ selected: editRoleForm.boundUsers.includes(user.id) }"
                  @click="toggleEditRoleUser(user.id)"
                >
                  <span class="user-dropdown-name">{{ user.name }}</span>
                  <span class="user-dropdown-id">{{ user.userId }}</span>
                  <svg v-if="editRoleForm.boundUsers.includes(user.id)" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </div>
              <div v-if="editRoleForm.boundUsers.length > 0" class="selected-users">
                <span
                  v-for="userId in editRoleForm.boundUsers"
                  :key="userId"
                  class="selected-user-tag"
                >
                  {{ getUserById(userId)?.name }}
                  <span class="remove-user" @click="removeEditRoleUser(userId)">×</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="closeEditRoleModal">取消</button>
        <button class="btn btn-primary" @click="updateRole">保存修改</button>
      </template>
    </Modal>

    <Modal
      :is-open="addInstitutionModalOpen"
      title="新增机构"
      width="600px"
      @close="closeAddInstitutionModal"
    >
      <div class="form-section">
        <div class="form-section-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构编号<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="institutionFormData.institutionCode" placeholder="请输入机构编号">
          </div>
          <div class="form-group">
            <label class="form-label">机构名称<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="institutionFormData.name" placeholder="请输入机构全称">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构类型<span class="required">*</span></label>
            <select class="form-select" v-model="institutionFormData.type">
              <option value="">请选择机构类型</option>
              <option value="单位">单位</option>
              <option value="部门">部门</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">机构状态<span class="required">*</span></label>
            <select class="form-select" v-model="institutionFormData.status">
              <option value="正常">正常</option>
              <option value="已注销">已注销</option>
            </select>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">联系信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构负责人<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="institutionFormData.legalPerson" placeholder="请输入机构负责人姓名">
          </div>
          <div class="form-group">
            <label class="form-label">联系电话</label>
            <input type="text" class="form-input" v-model="institutionFormData.phone" placeholder="请输入联系电话">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">所属地区<span class="required">*</span></label>
            <select class="form-select" v-model="institutionFormData.region">
              <option value="">请选择所属地区</option>
              <option value="吉林省长春市">吉林省长春市</option>
              <option value="吉林省吉林市">吉林省吉林市</option>
              <option value="吉林省辽源市">吉林省辽源市</option>
              <option value="辽宁省沈阳市">辽宁省沈阳市</option>
              <option value="辽宁省大连市">辽宁省大连市</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div class="form-group"></div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeAddInstitutionModal">取消</button>
        <button class="btn btn-primary" @click="saveInstitution">保存</button>
      </template>
    </Modal>

    <Modal
      :is-open="editInstitutionModalOpen"
      title="编辑机构"
      width="600px"
      @close="closeEditInstitutionModal"
    >
      <div class="form-section">
        <div class="form-section-title">基本信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构编号<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editInstitutionData.institutionCode" readonly>
          </div>
          <div class="form-group">
            <label class="form-label">机构名称<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editInstitutionData.name">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构类型<span class="required">*</span></label>
            <select class="form-select" v-model="editInstitutionData.type">
              <option value="单位">单位</option>
              <option value="部门">部门</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">机构状态<span class="required">*</span></label>
            <select class="form-select" v-model="editInstitutionData.status">
              <option value="正常">正常</option>
              <option value="已注销">已注销</option>
            </select>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">联系信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">机构负责人<span class="required">*</span></label>
            <input type="text" class="form-input" v-model="editInstitutionData.legalPerson">
          </div>
          <div class="form-group">
            <label class="form-label">联系电话</label>
            <input type="text" class="form-input" v-model="editInstitutionData.phone">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">所属地区<span class="required">*</span></label>
            <select class="form-select" v-model="editInstitutionData.region">
              <option value="吉林省长春市">吉林省长春市</option>
              <option value="吉林省吉林市">吉林省吉林市</option>
              <option value="吉林省辽源市">吉林省辽源市</option>
              <option value="辽宁省沈阳市">辽宁省沈阳市</option>
              <option value="辽宁省大连市">辽宁省大连市</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div class="form-group"></div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeEditInstitutionModal">取消</button>
        <button class="btn btn-primary" @click="updateInstitution">保存修改</button>
      </template>
    </Modal>

    <Modal
      :is-open="institutionDetailModalOpen"
      title="机构详情"
      width="700px"
      @close="closeInstitutionDetailModal"
    >
      <div class="detail-section">
        <div class="detail-section-title">基本信息</div>
        <div class="detail-row">
          <span class="detail-label">机构编号</span>
          <span class="detail-value">{{ currentInstitution?.institutionCode }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">机构名称</span>
          <span class="detail-value">{{ currentInstitution?.name }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">机构类型</span>
          <span class="detail-value">
            <span class="institution-type" :class="getInstitutionTypeClass(currentInstitution?.type)">
              {{ currentInstitution?.type }}
            </span>
          </span>
        </div>
        <div class="detail-row">
          <span class="detail-label">机构状态</span>
          <span class="detail-value">
            <span class="status-badge" :class="getInstitutionStatusClass(currentInstitution?.status)">
              {{ currentInstitution?.status }}
            </span>
          </span>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">联系信息</div>
        <div class="detail-row">
          <span class="detail-label">机构负责人</span>
          <span class="detail-value">{{ currentInstitution?.legalPerson }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">联系电话</span>
          <span class="detail-value">{{ currentInstitution?.phone }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">所属地区</span>
          <span class="detail-value">{{ currentInstitution?.region }}</span>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">持股信息</div>
        <div class="shareholder-list">
          <div class="shareholder-item">
            <div class="shareholder-info">
              <span class="shareholder-name">吉林银行股份有限公司</span>
              <span class="shareholder-meta">持股时间：2018-06-01 至今</span>
            </div>
            <span class="shareholder-equity">12,500万股（25.00%）</span>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeInstitutionDetailModal">关闭</button>
        <button class="btn btn-primary" @click="editFromDetail">编辑信息</button>
      </template>
    </Modal>

    <Modal
      :is-open="deleteInstitutionModalOpen"
      title="确认删除"
      width="500px"
      @close="closeDeleteInstitutionModal"
    >
      <div class="delete-confirm">
        <div class="delete-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </div>
        <div class="delete-title">确定要删除该机构吗？</div>
        <div class="delete-message">删除后无法恢复，请谨慎操作。</div>
      </div>

      <template #footer>
        <button class="btn btn-secondary" @click="closeDeleteInstitutionModal">取消</button>
        <button class="btn btn-danger" @click="confirmDeleteInstitution">确认删除</button>
      </template>
    </Modal>

    <UserSelector
      :is-open="userSelectorOpen"
      :users="users"
      @close="userSelectorOpen = false"
      @select="handleUserSelect"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import StatCard from '@/components/StatCard.vue'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'
import Transfer from '@/components/Transfer.vue'
import DatePicker from '@/components/DatePicker.vue'
import UserSelector from '@/components/UserSelector.vue'

const sidebarOpen = ref(false)
const activeTab = ref('user')

const addUserModalOpen = ref(false)
const editUserModalOpen = ref(false)
const addRoleModalOpen = ref(false)
const editRoleModalOpen = ref(false)

const filters = ref({
  userId: '',
  userName: '',
  institution: ''
})

const logFilters = ref({
  startDate: '',
  endDate: '',
  user: '',
  search: ''
})

const institutionForm = ref({
  user: '',
  institution: '',
  menuPermissions: []
})

const userSelectorOpen = ref(false)
const selectedUser = ref(null)

const selectedUserDisplay = computed(() => {
  if (!selectedUser.value) return ''
  return `${selectedUser.value.name} (${selectedUser.value.username})`
})

const openUserSelector = () => {
  userSelectorOpen.value = true
}

const handleUserSelect = (user) => {
  selectedUser.value = user
  institutionForm.value.user = user.username
}

const menuItems = [
  { key: 'shareholder', label: '股东管理', operations: ['查看', '新增', '编辑', '删除', '导出'] },
  { key: 'equity', label: '股权台账', operations: ['查看', '导出', '发起异动'] },
  { key: 'meeting', label: '会议管理', operations: ['查看', '新增', '编辑', '删除', '发起签章'] },
  { key: 'dividend', label: '分红管理', operations: ['查看', '新增', '编辑', '删除', '计算'] },
  { key: 'institution', label: '机构管理', operations: ['查看', '新增', '编辑', '删除'] },
  { key: 'workflow', label: '流程管理', operations: ['查看', '新增', '编辑', '删除', '审批'] },
  { key: 'permission', label: '权限管理', operations: ['查看', '新增', '编辑', '删除'] },
  { key: 'settings', label: '系统设置', operations: ['查看', '编辑'] }
]

const userForm = ref({
  userId: '',
  name: '',
  gender: '',
  institution: '',
  phone: '',
  idCard: '',
  status: '启用'
})

const editUserForm = ref({})

const roleForm = ref({
  roleName: '',
  status: '启用',
  description: '',
  boundUsers: []
})

const editRoleForm = ref({
  boundUsers: []
})

const roleUserSearch = ref('')
const showRoleUserDropdown = ref(false)
const editRoleUserSearch = ref('')
const showEditRoleUserDropdown = ref(false)

const filteredRoleUsers = computed(() => {
  if (!roleUserSearch.value) return users.value
  const keyword = roleUserSearch.value.toLowerCase()
  return users.value.filter(u =>
    u.name.toLowerCase().includes(keyword) || u.userId.toLowerCase().includes(keyword)
  )
})

const filteredEditRoleUsers = computed(() => {
  if (!editRoleUserSearch.value) return users.value
  const keyword = editRoleUserSearch.value.toLowerCase()
  return users.value.filter(u =>
    u.name.toLowerCase().includes(keyword) || u.userId.toLowerCase().includes(keyword)
  )
})

const roleFilter = ref({
  roleName: '',
  status: ''
})

const addInstitutionModalOpen = ref(false)
const editInstitutionModalOpen = ref(false)
const institutionDetailModalOpen = ref(false)
const deleteInstitutionModalOpen = ref(false)
const currentInstitution = ref(null)

const institutionFilters = ref({
  type: '',
  status: '',
  region: '',
  search: ''
})

const institutionFormData = ref({
  name: '',
  creditCode: '',
  type: '',
  status: '正常',
  legalPerson: '',
  phone: '',
  registeredAddress: '',
  contactAddress: '',
  registeredCapital: '',
  establishDate: '',
  registrationAuthority: '',
  region: '',
  businessScope: '',
  remark: ''
})

const editInstitutionData = ref({})

const institutionInfoColumns = ref([
  { key: 'institutionCode', label: '机构编号' },
  { key: 'name', label: '机构名称' },
  { key: 'type', label: '机构类型' },
  { key: 'legalPerson', label: '机构负责人' },
  { key: 'region', label: '所属地区' },
  { key: 'status', label: '状态' },
  { key: 'action', label: '操作' }
])

const institutions = ref([
  {
    id: 1,
    institutionCode: 'ORG001',
    name: '总行',
    creditCode: '91220000MA13XXXXXX',
    type: '单位',
    legalPerson: '王某某',
    region: '吉林省长春市',
    status: '正常',
    phone: '0431-88888888',
    registeredAddress: '吉林省长春市净月高新区生态大街XXXX号',
    registeredCapital: 500000,
    establishDate: '2015-03-15',
    registrationAuthority: '吉林省市场监督管理局'
  },
  {
    id: 2,
    institutionCode: 'ORG002',
    name: '长春分行',
    creditCode: '91220101MA13YYYYYY',
    type: '单位',
    legalPerson: '李某某',
    region: '吉林省长春市',
    status: '正常',
    phone: '0431-88888889',
    registeredAddress: '吉林省长春市朝阳区XXXX号',
    registeredCapital: 300000,
    establishDate: '2010-05-20',
    registrationAuthority: '长春市市场监督管理局'
  },
  {
    id: 3,
    institutionCode: 'ORG003',
    name: '吉林分行',
    creditCode: '912200001244XXXXXX',
    type: '单位',
    legalPerson: '张某某',
    region: '吉林省吉林市',
    status: '正常',
    phone: '0432-88888888',
    registeredAddress: '吉林省吉林市船营区XXXX号',
    registeredCapital: 200000,
    establishDate: '2012-01-01',
    registrationAuthority: '吉林市市场监督管理局'
  },
  {
    id: 4,
    institutionCode: 'ORG004',
    name: '辽源分行',
    creditCode: '91220400MA13ZZZZZZ',
    type: '单位',
    legalPerson: '赵某某',
    region: '吉林省辽源市',
    status: '正常',
    phone: '0437-88888888',
    registeredAddress: '吉林省辽源市龙山区XXXX号',
    registeredCapital: 150000,
    establishDate: '2013-06-15',
    registrationAuthority: '辽源市市场监督管理局'
  },
  {
    id: 5,
    institutionCode: 'ORG005',
    name: '沈阳分行',
    creditCode: '91210100MA13BBBBBB',
    type: '单位',
    legalPerson: '刘某某',
    region: '辽宁省沈阳市',
    status: '正常',
    phone: '024-88888888',
    registeredAddress: '辽宁省沈阳市沈河区XXXX号',
    registeredCapital: 250000,
    establishDate: '2014-08-20',
    registrationAuthority: '沈阳市市场监督管理局'
  },
  {
    id: 6,
    institutionCode: 'ORG006',
    name: '大连分行',
    creditCode: '91210200MA13CCCCCC',
    type: '单位',
    legalPerson: '陈某某',
    region: '辽宁省大连市',
    status: '正常',
    phone: '0411-88888888',
    registeredAddress: '辽宁省大连市中山区XXXX号',
    registeredCapital: 200000,
    establishDate: '2015-10-10',
    registrationAuthority: '大连市市场监督管理局'
  }
])

const filteredInstitutions = computed(() => {
  let result = institutions.value

  if (institutionFilters.value.type) {
    result = result.filter(item => item.type === institutionFilters.value.type)
  }

  if (institutionFilters.value.status) {
    result = result.filter(item => item.status === institutionFilters.value.status)
  }

  if (institutionFilters.value.region) {
    result = result.filter(item => item.region.includes(institutionFilters.value.region))
  }

  if (institutionFilters.value.search) {
    const search = institutionFilters.value.search.toLowerCase()
    result = result.filter(item =>
      item.name.toLowerCase().includes(search) ||
      item.creditCode.toLowerCase().includes(search)
    )
  }

  return result
})

const userColumns = ref([
  { key: 'userId', label: '用户工号' },
  { key: 'name', label: '姓名' },
  { key: 'gender', label: '性别' },
  { key: 'institution', label: '所属机构' },
  { key: 'phone', label: '手机号' },
  { key: 'idCard', label: '身份证号' },
  { key: 'lastLogin', label: '最后登录' },
  { key: 'status', label: '状态' },
  { key: 'action', label: '操作' }
])

const roleColumns = ref([
  { key: 'roleName', label: '角色名称' },
  { key: 'description', label: '角色描述' },
  { key: 'boundUsers', label: '绑定用户' },
  { key: 'createTime', label: '创建时间' },
  { key: 'status', label: '状态' },
  { key: 'action', label: '操作' }
])

const institutionColumns = ref([
  { key: 'username', label: '用户' },
  { key: 'name', label: '姓名' },
  { key: 'modules', label: '机构权限' },
  { key: 'menuPermissions', label: '菜单权限' },
  { key: 'assignTime', label: '分配时间' },
  { key: 'action', label: '操作' }
])

const logColumns = ref([
  { key: 'time', label: '时间' },
  { key: 'user', label: '用户' },
  { key: 'module', label: '操作模块' },
  { key: 'content', label: '操作内容' },
  { key: 'ip', label: 'IP地址' },
  { key: 'result', label: '结果' }
])

const users = ref([
  { id: 1, userId: 'U001', username: 'admin', name: '系统管理员', gender: '男', institution: '总行', phone: '13800138001', idCard: '110101199001011234', lastLogin: '2024-03-01 09:30:15', status: '启用' },
  { id: 2, userId: 'U002', username: 'zhangjl', name: '张经理', gender: '男', institution: '长春分行', phone: '13800138002', idCard: '110101199002021234', lastLogin: '2024-03-01 08:45:22', status: '启用' },
  { id: 3, userId: 'U003', username: 'liwei', name: '李伟', gender: '男', institution: '吉林分行', phone: '13800138003', idCard: '110101199003031234', lastLogin: '2024-02-29 17:20:10', status: '启用' },
  { id: 4, userId: 'U004', username: 'wangfang', name: '王芳', gender: '女', institution: '辽源分行', phone: '13800138004', idCard: '110101199004041234', lastLogin: '2024-02-28 14:15:33', status: '启用' },
  { id: 5, userId: 'U005', username: 'chenhao', name: '陈浩', gender: '男', institution: '沈阳分行', phone: '13800138005', idCard: '110101199005051234', lastLogin: '2024-02-27 09:10:45', status: '禁用' }
])

const roles = ref([
  { id: 1, roleName: '系统管理员', description: '拥有系统最高权限', boundUsers: '系统管理员', createTime: '2023-05-15', status: '启用' },
  { id: 2, roleName: '业务经理', description: '负责业务管理', boundUsers: '张经理', createTime: '2023-05-15', status: '启用' },
  { id: 3, roleName: '操作员', description: '日常业务操作', boundUsers: '李伟、陈浩', createTime: '2023-05-15', status: '启用' },
  { id: 4, roleName: '审计员', description: '负责审计监督', boundUsers: '王芳', createTime: '2023-05-15', status: '启用' }
])

const filteredRoles = computed(() => {
  return roles.value.filter(role => {
    if (roleFilter.value.roleName && role.roleName !== roleFilter.value.roleName) return false
    if (roleFilter.value.status && role.status !== roleFilter.value.status) return false
    return true
  })
})

const institutionPermissions = ref([
  { 
    id: 1, 
    username: 'liwei', 
    name: '李伟',
    institution: '长春分行',
    modules: '总行、长春分行',
    menuPermissions: ['股东管理', '股权台账', '会议管理'],
    operationPermissions: {
      '股东管理': ['查看', '新增', '编辑'],
      '股权台账': ['查看', '导出'],
      '会议管理': ['查看']
    },
    assignTime: '2024-03-01' 
  },
  { 
    id: 2, 
    username: 'zhangjl', 
    name: '张经理',
    institution: '长春分行',
    modules: '全部机构',
    menuPermissions: ['股东管理', '股权台账', '会议管理', '分红管理', '机构管理', '流程管理', '权限管理', '系统设置'],
    operationPermissions: {
      '股东管理': ['查看', '新增', '编辑', '删除', '导出'],
      '股权台账': ['查看', '导出', '发起异动'],
      '会议管理': ['查看', '新增', '编辑', '删除', '发起签章'],
      '分红管理': ['查看', '新增', '编辑', '删除', '计算'],
      '机构管理': ['查看', '新增', '编辑', '删除'],
      '流程管理': ['查看', '新增', '编辑', '删除', '审批'],
      '权限管理': ['查看', '新增', '编辑', '删除'],
      '系统设置': ['查看', '编辑']
    },
    assignTime: '2024-02-28' 
  }
])

const operationLogs = ref([
  { id: 1, time: '2024-03-01 09:30:15', user: 'admin', module: '权限管理', content: '新增用户：liwei', ip: '192.168.1.100', result: '成功' },
  { id: 2, time: '2024-03-01 08:45:22', user: 'zhangjl', module: '股东管理', content: '更新股东信息：张三', ip: '192.168.1.101', result: '成功' },
  { id: 3, time: '2024-02-29 17:20:10', user: 'liwei', module: '股权台账', content: '查询股权变更记录', ip: '192.168.1.102', result: '成功' }
])

const permissionModules = ref([
  { name: '股东信息管理', admin: true, manager: true, operator: true, viewer: true },
  { name: '股权台账管理', admin: true, manager: true, operator: true, viewer: true },
  { name: '会议管理', admin: true, manager: true, operator: false, viewer: true },
  { name: '分红管理', admin: true, manager: true, operator: false, viewer: true },
  { name: '系统设置', admin: true, manager: false, operator: false, viewer: false },
  { name: '权限管理', admin: true, manager: false, operator: false, viewer: false }
])

const filteredUsers = computed(() => {
  return users.value.filter(user => {
    if (filters.value.userId && !user.userId.toLowerCase().includes(filters.value.userId.toLowerCase())) return false
    if (filters.value.userName && !user.name.toLowerCase().includes(filters.value.userName.toLowerCase())) return false
    if (filters.value.institution && user.institution !== filters.value.institution) return false
    return true
  })
})

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const switchTab = (tabName) => {
  activeTab.value = tabName
}

const getRoleClass = (role) => {
  const roleMap = {
    '系统管理员': 'role-admin',
    '业务经理': 'role-manager',
    '操作员': 'role-operator',
    '审计员': 'role-viewer'
  }
  return roleMap[role] || ''
}

const getStatusClass = (status) => {
  const statusMap = {
    '启用': 'status-active',
    '成功': 'status-active',
    '禁用': 'status-inactive'
  }
  return statusMap[status] || ''
}

const openAddUserModal = () => {
  userForm.value = {
    userId: '',
    name: '',
    gender: '',
    institution: '',
    phone: '',
    idCard: '',
    status: '启用'
  }
  addUserModalOpen.value = true
}

const closeAddUserModal = () => {
  addUserModalOpen.value = false
}

const openEditUserModal = (user) => {
  editUserForm.value = { ...user }
  editUserModalOpen.value = true
}

const closeEditUserModal = () => {
  editUserModalOpen.value = false
}

const openAddRoleModal = () => {
  roleForm.value = {
    roleName: '',
    status: '启用',
    description: '',
    boundUsers: []
  }
  roleUserSearch.value = ''
  showRoleUserDropdown.value = false
  addRoleModalOpen.value = true
}

const closeAddRoleModal = () => {
  addRoleModalOpen.value = false
  showRoleUserDropdown.value = false
}

const openEditRoleModal = (role) => {
  editRoleForm.value = { 
    ...role,
    boundUsers: role.boundUsers ? role.boundUsers.split('、').map(name => {
      const user = users.value.find(u => u.name === name)
      return user ? user.id : null
    }).filter(Boolean) : []
  }
  editRoleUserSearch.value = ''
  showEditRoleUserDropdown.value = false
  editRoleModalOpen.value = true
}

const closeEditRoleModal = () => {
  editRoleModalOpen.value = false
  showEditRoleUserDropdown.value = false
}

const handleRoleUserSearch = () => {
  showRoleUserDropdown.value = true
}

const handleEditRoleUserSearch = () => {
  showEditRoleUserDropdown.value = true
}

const toggleRoleUser = (userId) => {
  const index = roleForm.value.boundUsers.indexOf(userId)
  if (index > -1) {
    roleForm.value.boundUsers.splice(index, 1)
  } else {
    roleForm.value.boundUsers.push(userId)
  }
}

const toggleEditRoleUser = (userId) => {
  const index = editRoleForm.value.boundUsers.indexOf(userId)
  if (index > -1) {
    editRoleForm.value.boundUsers.splice(index, 1)
  } else {
    editRoleForm.value.boundUsers.push(userId)
  }
}

const removeRoleUser = (userId) => {
  const index = roleForm.value.boundUsers.indexOf(userId)
  if (index > -1) {
    roleForm.value.boundUsers.splice(index, 1)
  }
}

const removeEditRoleUser = (userId) => {
  const index = editRoleForm.value.boundUsers.indexOf(userId)
  if (index > -1) {
    editRoleForm.value.boundUsers.splice(index, 1)
  }
}

const getUserById = (userId) => {
  return users.value.find(u => u.id === userId)
}

const saveUser = () => {
  if (!userForm.value.userId || !userForm.value.name || !userForm.value.gender || !userForm.value.institution || !userForm.value.phone || !userForm.value.idCard) {
    alert('请填写必填项')
    return
  }
  const newUser = {
    id: users.value.length + 1,
    ...userForm.value,
    lastLogin: '-'
  }
  users.value.push(newUser)
  alert('用户已创建！')
  closeAddUserModal()
}

const updateUser = () => {
  const index = users.value.findIndex(item => item.id === editUserForm.value.id)
  if (index !== -1) {
    users.value[index] = { ...editUserForm.value }
  }
  alert('用户信息已更新！')
  closeEditUserModal()
}

const saveRole = () => {
  if (!roleForm.value.roleName) {
    alert('请填写角色名称')
    return
  }
  const boundUserNames = roleForm.value.boundUsers.map(id => {
    const user = users.value.find(u => u.id === id)
    return user ? user.name : ''
  }).filter(Boolean)
  const newRole = {
    id: roles.value.length + 1,
    roleName: roleForm.value.roleName,
    description: roleForm.value.description,
    boundUsers: boundUserNames.join('、') || '无',
    createTime: new Date().toISOString().split('T')[0],
    status: roleForm.value.status
  }
  roles.value.push(newRole)
  alert('角色已创建！')
  closeAddRoleModal()
}

const updateRole = () => {
  const boundUserNames = editRoleForm.value.boundUsers.map(id => {
    const user = users.value.find(u => u.id === id)
    return user ? user.name : ''
  }).filter(Boolean)
  const index = roles.value.findIndex(item => item.id === editRoleForm.value.id)
  if (index !== -1) {
    roles.value[index] = {
      ...editRoleForm.value,
      boundUsers: boundUserNames.join('、') || '无'
    }
  }
  alert('角色信息已更新！')
  closeEditRoleModal()
}

const deleteRole = (role) => {
  if (confirm('确定要删除该角色吗？')) {
    const index = roles.value.findIndex(item => item.id === role.id)
    if (index !== -1) {
      roles.value.splice(index, 1)
    }
    alert('角色已删除！')
  }
}

const assignInstitutionPermission = () => {
  if (!institutionForm.value.user) {
    alert('请选择用户')
    return
  }
  if (!institutionForm.value.institution) {
    alert('请选择查询权限机构')
    return
  }
  if (institutionForm.value.menuPermissions.length === 0) {
    alert('请选择菜单权限')
    return
  }
  
  const userMap = {
    'zhangjl': '张经理',
    'liwei': '李伟',
    'chenhao': '陈浩',
    'wangfang': '王芳'
  }
  
  const institutionMap = {
    'zhangjl': '长春分行',
    'liwei': '长春分行',
    'chenhao': '吉林分行',
    'wangfang': '辽源分行'
  }
  
  const existingIndex = institutionPermissions.value.findIndex(
    item => item.username === institutionForm.value.user
  )
  
  const selectedInstitution = institutionForm.value.institution
  const menuPerms = institutionForm.value.menuPermissions.map(item => item.label)
  const operationPerms = {}
  institutionForm.value.menuPermissions.forEach(item => {
    operationPerms[item.label] = item.selectedOperations || item.operations
  })
  
  if (existingIndex !== -1) {
    const existing = institutionPermissions.value[existingIndex]
    if (existing.modules === '全部机构') {
      alert(`${userMap[institutionForm.value.user]}已拥有全部机构权限`)
      return
    }
    const currentInstitutions = existing.modules.split('、')
    if (currentInstitutions.includes(selectedInstitution)) {
      alert(`${userMap[institutionForm.value.user]}已拥有${selectedInstitution}的权限`)
      return
    }
    institutionPermissions.value[existingIndex].modules = existing.modules + '、' + selectedInstitution
    institutionPermissions.value[existingIndex].menuPermissions = [...new Set([...existing.menuPermissions, ...menuPerms])]
    institutionPermissions.value[existingIndex].operationPermissions = {
      ...existing.operationPermissions,
      ...operationPerms
    }
    alert(`已为${userMap[institutionForm.value.user]}追加${selectedInstitution}的访问权限`)
  } else {
    const newPermission = {
      id: institutionPermissions.value.length + 1,
      username: institutionForm.value.user,
      name: userMap[institutionForm.value.user],
      institution: institutionMap[institutionForm.value.user],
      modules: selectedInstitution,
      menuPermissions: menuPerms,
      operationPermissions: operationPerms,
      assignTime: new Date().toISOString().split('T')[0]
    }
    institutionPermissions.value.push(newPermission)
    alert(`已为${userMap[institutionForm.value.user]}分配权限成功`)
  }
  institutionForm.value = { user: '', institution: '', menuPermissions: [] }
}

const removeInstitutionPermission = (permission) => {
  if (confirm('确定要删除此权限分配吗？')) {
    const index = institutionPermissions.value.findIndex(item => item.id === permission.id)
    if (index !== -1) {
      institutionPermissions.value.splice(index, 1)
    }
  }
}

const permissionDetailOpen = ref(false)
const currentPermissionDetail = ref(null)

const openPermissionDetail = (permission) => {
  currentPermissionDetail.value = permission
  permissionDetailOpen.value = true
}

const closePermissionDetail = () => {
  permissionDetailOpen.value = false
  currentPermissionDetail.value = null
}

const menuTransferExpanded = ref(false)

const toggleMenuTransfer = () => {
  menuTransferExpanded.value = !menuTransferExpanded.value
}

const editPermissionModalOpen = ref(false)
const editPermissionForm = ref(null)

const openEditPermissionModal = (permission) => {
  const menuPermissionsData = permission.menuPermissions.map(menu => {
    const menuItem = menuItems.find(item => item.label === menu)
    if (menuItem) {
      return {
        ...menuItem,
        selectedOperations: permission.operationPermissions[menu] || menuItem.operations
      }
    }
    return null
  }).filter(Boolean)
  
  editPermissionForm.value = {
    id: permission.id,
    username: permission.username,
    name: permission.name,
    institution: permission.institution,
    modules: permission.modules,
    menuPermissionsData: menuPermissionsData
  }
  editPermissionModalOpen.value = true
}

const closeEditPermissionModal = () => {
  editPermissionModalOpen.value = false
  editPermissionForm.value = null
}

const saveEditPermission = () => {
  if (!editPermissionForm.value) return
  
  const index = institutionPermissions.value.findIndex(item => item.id === editPermissionForm.value.id)
  if (index !== -1) {
    const menuPerms = editPermissionForm.value.menuPermissionsData.map(item => item.label)
    const operationPerms = {}
    editPermissionForm.value.menuPermissionsData.forEach(item => {
      operationPerms[item.label] = item.selectedOperations || item.operations
    })
    
    institutionPermissions.value[index] = {
      ...institutionPermissions.value[index],
      modules: editPermissionForm.value.modules,
      menuPermissions: menuPerms,
      operationPermissions: operationPerms
    }
    alert('权限修改成功！')
    closeEditPermissionModal()
  }
}

const getInstitutionTypeClass = (type) => {
  const typeMap = {
    '国有企业': 'type-state',
    '民营企业': 'type-private',
    '外资企业': 'type-foreign',
    '其他': 'type-other'
  }
  return typeMap[type] || 'type-other'
}

const getInstitutionStatusClass = (status) => {
  const statusMap = {
    '正常': 'status-active',
    '已注销': 'status-inactive'
  }
  return statusMap[status] || ''
}

const formatCapital = (capital) => {
  if (!capital) return '0'
  return capital.toLocaleString()
}

const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

const openAddInstitutionModal = () => {
  institutionFormData.value = {
    institutionCode: '',
    name: '',
    type: '',
    status: '正常',
    legalPerson: '',
    phone: '',
    region: ''
  }
  addInstitutionModalOpen.value = true
}

const closeAddInstitutionModal = () => {
  addInstitutionModalOpen.value = false
}

const openEditInstitutionModal = (institution) => {
  currentInstitution.value = institution
  editInstitutionData.value = { ...institution }
  editInstitutionModalOpen.value = true
}

const closeEditInstitutionModal = () => {
  editInstitutionModalOpen.value = false
}

const openInstitutionDetailModal = (institution) => {
  currentInstitution.value = institution
  institutionDetailModalOpen.value = true
}

const closeInstitutionDetailModal = () => {
  institutionDetailModalOpen.value = false
}

const openDeleteInstitutionModal = (institution) => {
  currentInstitution.value = institution
  deleteInstitutionModalOpen.value = true
}

const closeDeleteInstitutionModal = () => {
  deleteInstitutionModalOpen.value = false
}

const saveInstitution = () => {
  if (!institutionFormData.value.institutionCode || !institutionFormData.value.name || !institutionFormData.value.type) {
    alert('请填写必填项')
    return
  }

  const newInstitution = {
    id: institutions.value.length + 1,
    ...institutionFormData.value
  }
  institutions.value.push(newInstitution)
  alert('机构信息已保存！')
  closeAddInstitutionModal()
}

const updateInstitution = () => {
  const index = institutions.value.findIndex(item => item.id === editInstitutionData.value.id)
  if (index !== -1) {
    institutions.value[index] = { ...editInstitutionData.value }
  }
  alert('机构信息已更新！')
  closeEditInstitutionModal()
}

const confirmDeleteInstitution = () => {
  const index = institutions.value.findIndex(item => item.id === currentInstitution.value.id)
  if (index !== -1) {
    institutions.value.splice(index, 1)
  }
  alert('机构已删除！')
  closeDeleteInstitutionModal()
}

const editFromDetail = () => {
  closeInstitutionDetailModal()
  setTimeout(() => {
    openEditInstitutionModal(currentInstitution.value)
  }, 300)
}
</script>

<style scoped>
.permissions-page {
  min-height: 100vh;
  background-color: var(--color-grey-50);
}

.main-container {
  padding-top: 64px;
  min-height: 100vh;
  padding-left: 24px;
  padding-right: 24px;
}

.content {
  padding: 24px;
  overflow-y: auto;
  max-width: 100%;
  box-sizing: border-box;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-grey-900);
}

.page-actions {
  display: flex;
  gap: 12px;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-primary {
  background: var(--jlbank-red);
  color: var(--color-white);
}

.btn-primary:hover {
  background: var(--jlbank-red-dark);
}

.btn-secondary {
  background: var(--color-white);
  color: var(--color-grey-700);
  border: 1px solid var(--color-grey-200);
}

.btn-secondary:hover {
  background: var(--color-grey-50);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  background: var(--color-white);
  padding: 20px;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
}

.stat-label {
  font-size: 13px;
  color: var(--color-grey-500);
  margin-bottom: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-grey-900);
}

.tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--color-grey-200);
  margin-bottom: 20px;
}

.tab {
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-500);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
}

.tab:hover {
  color: var(--color-grey-700);
}

.tab.active {
  color: var(--jlbank-red);
  border-bottom-color: var(--jlbank-red);
}

.filter-bar {
  background: var(--color-white);
  padding: 16px 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  display: flex;
  gap: 16px;
  align-items: center;
  box-shadow: var(--shadow-sm);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.filter-group :deep(.date-picker-wrapper) {
  display: inline-block;
  width: 160px;
  min-width: 160px;
}

.date-filter {
  white-space: nowrap;
}

.date-filter :deep(.date-picker-wrapper) {
  display: inline-block;
  width: 160px;
  min-width: 160px;
}

.filter-label {
  font-size: 14px;
  color: var(--color-grey-600);
}

.filter-input {
  padding: 8px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  min-width: 140px;
}

.filter-select {
  padding: 8px 32px 8px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  min-width: 140px;
  background-color: var(--color-white);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 8px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
}

.filter-select:hover {
  border-color: var(--color-grey-300);
}

.filter-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.user-select-input {
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 8px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
}

.user-select-input:hover {
  border-color: var(--color-grey-300);
}

.user-select-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.search-box {
  flex: 1;
}

.search-box input {
  width: 100%;
  padding: 8px 12px 8px 36px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
}

.filter-input {
  padding: 8px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  min-width: 140px;
}

.filter-input:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.filter-actions {
  margin-left: auto;
  display: flex;
  gap: 8px;
}

.card {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-grey-100);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
}

.role-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.role-admin {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.role-manager {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.role-operator {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.role-viewer {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-600);
}

.status-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-active {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.status-inactive {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-500);
}

.action-btns {
  display: flex;
  gap: 8px;
}

.btn-icon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-600);
  transition: all 0.2s;
}

.btn-icon:hover {
  background: var(--color-grey-50);
  color: var(--jlbank-red);
}

.menu-permissions-cell {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.menu-tag {
  display: inline-block;
  padding: 2px 8px;
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
  border-radius: 4px;
  font-size: 12px;
}

.permission-detail {
  padding: 0;
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-800);
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-grey-200);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.info-item {
  display: flex;
  align-items: center;
}

.info-label {
  color: var(--color-grey-500);
  font-size: 13px;
  min-width: 70px;
}

.info-value {
  color: var(--color-grey-800);
  font-size: 14px;
}

.permission-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.permission-tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 13px;
}

.permission-tag.institution {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.permission-tag.menu {
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.operation-permissions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.operation-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  background: var(--color-grey-50);
  border-radius: 6px;
}

.operation-menu {
  font-weight: 500;
  color: var(--color-grey-700);
  min-width: 80px;
  font-size: 13px;
}

.operation-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.operation-tag {
  display: inline-block;
  padding: 2px 8px;
  background: var(--color-white);
  border: 1px solid var(--color-grey-200);
  border-radius: 4px;
  font-size: 12px;
  color: var(--color-grey-600);
}

.menu-transfer-bar {
  flex-direction: column;
  align-items: stretch;
}

.menu-transfer-bar .filter-group {
  width: 100%;
  flex-direction: column;
  align-items: stretch;
}

.menu-transfer-bar .filter-label {
  margin-bottom: 8px;
}

.transfer-content {
  margin-top: 12px;
  width: 100%;
}

.transfer-content .transfer {
  width: 100%;
}

.transfer-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 12px 16px;
  background: var(--color-grey-50);
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.transfer-header-row:hover {
  background: var(--color-grey-100);
}

.transfer-header-row .filter-label {
  margin-bottom: 0;
  font-weight: 500;
}

.toggle-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-grey-500);
  font-size: 13px;
}

.toggle-btn svg {
  transition: transform 0.3s;
}

.toggle-btn svg.rotated {
  transform: rotate(180deg);
}

.edit-permission-form {
  padding: 0;
}

.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid var(--color-grey-100);
}

.page-info {
  font-size: 14px;
  color: var(--color-grey-500);
}

.page-btns {
  display: flex;
  gap: 8px;
}

.page-btn {
  padding: 8px 14px;
  border: 1px solid var(--color-grey-200);
  background: var(--color-white);
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.page-btn.active {
  background: var(--jlbank-red);
  color: var(--color-white);
  border-color: var(--jlbank-red);
}

.permission-matrix {
  background: var(--color-white);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.matrix-header {
  display: grid;
  grid-template-columns: 200px repeat(4, 1fr);
  background: var(--color-grey-50);
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-grey-200);
  font-size: 13px;
  font-weight: 600;
  color: var(--color-grey-500);
}

.matrix-row {
  display: grid;
  grid-template-columns: 200px repeat(4, 1fr);
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-grey-100);
  align-items: center;
}

.matrix-row:hover {
  background: var(--color-grey-50);
}

.module-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
}

.permission-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.form-section {
  margin-bottom: 24px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-grey-600);
  margin-bottom: 6px;
}

.form-label .required {
  color: var(--jlbank-red);
  margin-left: 2px;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.form-input[readonly] {
  background-color: var(--color-grey-50);
  color: var(--color-grey-500);
}

.form-select {
  width: 100%;
  padding: 10px 36px 10px 12px;
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  background-color: var(--color-white);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: all 0.2s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
}

.form-select:hover {
  border-color: var(--color-grey-300);
}

.form-select:focus {
  outline: none;
  border-color: var(--jlbank-red);
  box-shadow: 0 0 0 3px rgba(196, 30, 58, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.user-search-wrapper {
  position: relative;
}

.user-search-input-wrapper {
  position: relative;
}

.user-search-input-wrapper .form-input {
  width: 100%;
}

.user-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: 200px;
  overflow-y: auto;
  background: var(--color-white);
  border: 1px solid var(--color-grey-200);
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 100;
  margin-top: 4px;
}

.user-dropdown-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  cursor: pointer;
  transition: background 0.2s;
  border-bottom: 1px solid var(--color-grey-100);
}

.user-dropdown-item:last-child {
  border-bottom: none;
}

.user-dropdown-item:hover {
  background: var(--color-grey-50);
}

.user-dropdown-item.selected {
  background: rgba(196, 30, 58, 0.05);
}

.user-dropdown-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-grey-800);
}

.user-dropdown-id {
  font-size: 12px;
  color: var(--color-grey-500);
}

.selected-users {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.selected-user-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
  border-radius: 4px;
  font-size: 12px;
}

.remove-user {
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  margin-left: 2px;
}

.remove-user:hover {
  color: var(--color-error);
}

.btn-danger {
  background: #DC2626;
  color: var(--color-white);
}

.btn-danger:hover {
  background: #B91C1C;
}

.institution-name {
  font-weight: 500;
  color: var(--color-grey-800);
}

.institution-type {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-state {
  background: rgba(196, 30, 58, 0.1);
  color: var(--jlbank-red);
}

.type-private {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.type-foreign {
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
}

.type-other {
  background: rgba(100, 100, 100, 0.1);
  color: var(--color-grey-500);
}

.form-section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-grey-100);
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-grey-100);
}

.detail-row {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px dashed var(--color-grey-100);
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  width: 140px;
  font-size: 13px;
  color: var(--color-grey-500);
  flex-shrink: 0;
}

.detail-value {
  flex: 1;
  font-size: 14px;
  color: var(--color-grey-800);
  font-weight: 500;
}

.shareholder-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.shareholder-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: var(--color-grey-50);
  border-radius: 8px;
}

.shareholder-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.shareholder-name {
  font-size: 14px;
  font-weight: 500;
}

.shareholder-meta {
  font-size: 12px;
  color: var(--color-grey-400);
}

.shareholder-equity {
  font-size: 14px;
  font-weight: 600;
  color: var(--jlbank-red);
}

.delete-confirm {
  text-align: center;
  padding: 20px;
}

.delete-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: #fef2f2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #DC2626;
}

.delete-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.delete-message {
  font-size: 14px;
  color: var(--color-grey-500);
}

.search-box input {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z'/%3e%3c/svg%3e");
  background-position: left 12px center;
  background-repeat: no-repeat;
  background-size: 16px 16px;
}

.search-box input:focus {
  outline: none;
  border-color: var(--jlbank-red);
}

.page-btn:hover {
  background: var(--color-grey-50);
}
</style>