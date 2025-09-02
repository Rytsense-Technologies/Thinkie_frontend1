import { AppUrl } from '../../constants/apiUrlConstants';
import { removeLocalStorage } from '../../hooks/useLocalStorage';
import { postData } from '../../services/api/apiService';

export const logoutCandidate = async ({ navigation }) => {
  await postData(AppUrl.candidateLogout).finally(() => {
    removeLocalStorage('accessKey');
    removeLocalStorage('userType');
    navigation();
  });
};
